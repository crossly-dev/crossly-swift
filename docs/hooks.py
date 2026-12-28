"""Build-time content for the documentation site (an MkDocs hook: see `hooks` in mkdocs.yml).

No page of the site is written by hand under docs/. Every page is made here, on each build, from files the
repository already has, so a release that regenerates seller/ and buyer/ needs no change to the site:

    index.md                  README.md
    changelog.md              CHANGELOG.md
    <side>/index.md           the package, its API classes, where the models are, authorization
    <side>/endpoints.md       the endpoint table of the generator's README
    <side>/models.md          every model of the package, linked to its source file (when site.json says where)
    <side>/<Name>Api.md       the generated page of one API class

The navigation is built from the same listing, so a new API class gets its page and its entry by itself.

This file is the same in every Crossly SDK repository. What differs between languages is in docs/site.json: where
the generator writes its API pages and its README, where the model sources are, how the package is installed.

The generated Markdown is written to be read on GitHub. These things are changed on the way in, whichever
generator wrote it:
  - links: `../README.md…` (the generator's "back to" links, which assume its README sits above the page) go to
    the pages above; an authorization link to a scheme the generator's README has no section for goes to the
    package page; the README's links into the API pages lose the folder; README links to files that are not
    pages go to GitHub;
  - anchors: a link to a method (`OrdersApi.md#getOrder`) is written the way the heading's id is (lowercase), and
    the `<a name="…"></a>` lines some generators put above a heading are dropped (the heading has the id);
  - headings: a method that is a `# **name**` heading, a second, third, … page title, becomes `##`, and the
    `###` and `####` headings under each method (Example, Parameters, …) are kept out of the search index;
  - placeholders such as `<domain>` and types such as `List<String>` in prose, which a browser would swallow as an
    unknown tag, are escaped.

Managed by tools/sdk-repo/seed.mjs in the Crossly monorepo: edits here are overwritten on the next seed.
"""

from __future__ import annotations

import json
import logging
import posixpath
import re
import unicodedata
from pathlib import Path

from mkdocs.exceptions import PluginError
from mkdocs.structure.files import File

log = logging.getLogger("mkdocs.hooks.crossly")

ROOT = Path(__file__).resolve().parent.parent
SITE = json.loads((ROOT / "docs" / "site.json").read_text(encoding="utf-8"))
REPO = SITE["repo"]
BRANCH = "main"
# Inside seller/ and buyer/: the folder of the generated API pages, and the generator's README.
PAGES = SITE["pages"].strip("/")
README = SITE["readme"].strip("/")
SIDES = (("seller", "Seller"), ("buyer", "Buyer"))
LINKS = (
    ("Crossly docs", "https://crossly.net/docs"),
    ("API quickstart", "https://crossly.net/docs/api-quickstart"),
)

# Tags that are meant as HTML when they appear in the Markdown (the README's centred header, <br>, …).
HTML_TAGS = frozenset(
    "a abbr b blockquote br code dd del details div dl dt em h1 h2 h3 h4 h5 h6 hr i img ins kbd li ol p picture pre "
    "s source span strong sub summary sup table tbody td th thead tr u ul".split()
)
_INLINE = re.compile(r"(`+)(.+?)\1|<(/?)([A-Za-z][\w.-]*)([^<>`\n]*)>")
_MD_LINK = re.compile(r"\]\(([^)\s]+)\)")
# A method's heading, as the generators write it: `# **name**`, `## name` or ``## `name()` ``.
_METHOD_HEADING = re.compile(r"^(?:# \*\*(.+)\*\*|## `?(\w+)(?:\(\))?`?)\s*$")
_SUB_HEADING = re.compile(r"^(#{3,4}) ([A-Za-z][\w ]*?)\s*$")
_NAME_ANCHOR = re.compile(r'^<a name="[^"]*"></a>\s*$')
_README_ABOVE = re.compile(r"^(?:\.\./)+README\.md$")
_README_LINK = re.compile(r"\]\((?:\.\./)+README\.md#([^)\s]+)\)")
# Where the API description under the generator's README title ends, and the paragraphs before it that are not it.
_BOILERPLATE = re.compile(r"^(?:This [^\n]{1,40} is automatically generated|\*Automatically generated|<a name=)", re.M)
_INTRO_NOISE = re.compile(r"^(?:Crossly \w+ API\n- API version|\w+ - the \w+ gem for )")

# A link to another Markdown file, with its text: the generators link a few types to model pages they do not write.
_PAGE_LINK = re.compile(r"\[((?:[^\[\]]|\[[^\[\]]*\])*)\]\(([^)\s#]+\.md)(?:#[^)\s]*)?\)")
# The section of the home page (the repository's README) that says which credential each client takes.
CREDENTIALS = "Two clients, two credentials"

# What was changed that a reader of the build log should know, per side: authorization links to a scheme the
# generator's README has no section for, and links to model pages that are not in the repository (text kept).
_RETARGETED: dict[str, int] = {}
_UNLINKED: dict[str, int] = {}


def _read(path: Path) -> str:
    return path.read_text(encoding="utf-8").replace("\r\n", "\n")


def _slug(text: str) -> str:
    """The id Markdown's toc extension gives a heading with this text."""
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode("ascii")
    return re.sub(r"[-\s]+", "-", re.sub(r"[^\w\s-]", "", text).strip().lower())


def _prose(text: str, line_fn) -> str:
    """Apply `line_fn` to every line that is not inside a fenced code block."""
    out, fence = [], False
    for line in text.split("\n"):
        if line.lstrip().startswith("```"):
            fence = not fence
            out.append(line)
        else:
            out.append(line if fence else line_fn(line))
    return "\n".join(out)


def _escape_placeholders(line: str) -> str:
    def sub(m: re.Match) -> str:
        if m.group(1) or m.group(4).lower() in HTML_TAGS:
            return m.group(0)
        return f"&lt;{m.group(3)}{m.group(4)}{m.group(5)}&gt;"

    # Again until nothing changes: in `Map<String, List<String>>` the inner type is escaped first, then the outer.
    while True:
        escaped = _INLINE.sub(sub, line)
        if escaped == line:
            return line
        line = escaped


def _relink(line: str, resolve) -> str:
    def sub(m: re.Match) -> str:
        target = m.group(1)
        if target.startswith("#") or re.match(r"^[A-Za-z][A-Za-z0-9+.-]*:|^//", target):
            return m.group(0)
        return f"]({resolve(target)})"

    return _MD_LINK.sub(sub, line)


def _method_link(path: str, fragment: str) -> str:
    """A link to a method of an API page: the fragment as the heading's id is written."""
    if not fragment:
        return path
    return f"{path}#{_slug(fragment)}" if path.endswith(".md") else f"{path}#{fragment}"


def _from_readme(target: str) -> str:
    """A relative link in the root README or CHANGELOG: a page of the site when there is one, else the file on GitHub."""
    path, _, fragment = target.partition("#")
    clean = path.strip("/")
    if clean == "CHANGELOG.md":
        return f"changelog.md#{fragment}" if fragment else "changelog.md"
    if clean == "README.md":
        return f"index.md#{fragment}" if fragment else "index.md"
    for side, _label in SIDES:
        if clean in (f"{side}/{PAGES}", f"{side}/{PAGES}/README.md", f"{side}/{README}", f"{side}/README.md"):
            return f"{side}/index.md"
        if clean.startswith(f"{side}/{PAGES}/") and (ROOT / clean).is_file():
            return _method_link(f"{side}/{clean.rsplit('/', 1)[1]}", fragment)
    fragment = f"#{fragment}" if fragment else ""
    if (ROOT / clean).is_dir():
        return f"{REPO}/tree/{BRANCH}/{clean}{fragment}"
    if (ROOT / clean).is_file():
        return f"{REPO}/blob/{BRANCH}/{clean}{fragment}"
    return target  # not in the repository: left as written, so the strict build reports it


def _from_generator_readme(target: str) -> str:
    """A relative link in the generator's README, which sits in <side>/ while its API pages are in <side>/<PAGES>/."""
    path, _, fragment = target.partition("#")
    folder = posixpath.relpath(PAGES, posixpath.dirname(README) or ".")
    path = posixpath.normpath(path) if path else path  # one generator writes `doc//OrdersApi.md`
    if folder != "." and path.startswith(f"{folder}/"):
        path = path[len(folder) + 1 :]
    return _method_link(path, fragment)


def _api_page(text: str, side: str, names: set, anchors: set, has_models: bool, credentials: str) -> tuple[str, int]:
    """One generated API page as a page of the site, and the number of methods on it."""

    def unlink(m: re.Match) -> str:
        target = m.group(2)
        if _README_ABOVE.match(target) or target in names:
            return m.group(0)
        _UNLINKED[side] = _UNLINKED.get(side, 0) + 1
        return m.group(1)

    def resolve(target: str) -> str:
        path, _, fragment = target.partition("#")
        if not _README_ABOVE.match(path):
            return _method_link(path, fragment)  # links between the API pages already resolve
        slug = fragment.lower()
        if slug in ("documentation-for-api-endpoints", "endpoints"):
            return "endpoints.md"
        if slug in ("documentation-for-models", "models"):
            return "models.md" if has_models else "index.md#models"
        if not fragment:
            return "index.md"
        # Section anchors of the generator's README (the authorization schemes) are on the index page; ids are
        # lowercase. A scheme the README has no section for (some generators write none) goes to where the
        # credentials are explained.
        if slug in anchors:
            return f"index.md#{slug}"
        _RETARGETED[side] = _RETARGETED.get(side, 0) + 1
        return "index.md#authorization" if "authorization" in anchors else credentials

    out, fence, method, methods = [], False, "page", 0
    for i, line in enumerate(text.split("\n")):
        if line.lstrip().startswith("```"):
            fence = not fence
            out.append(line)
            continue
        if fence:
            out.append(line)
            continue
        if _NAME_ANCHOR.match(line):
            continue
        m = _METHOD_HEADING.match(line)
        if m:
            methods += 1
            method = m.group(1) or m.group(2)
            out.append(f"## **{m.group(1)}**" if m.group(1) else line.rstrip())
            continue
        m = _SUB_HEADING.match(line)
        if m:
            # Example, Parameters, Return type, … repeat under every method. Written as HTML with
            # data-search-exclude, the search index holds one entry per method (name, signature, description)
            # instead of seven, and none of the example code.
            tag, title = f"h{len(m.group(1))}", m.group(2)
            slug = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
            out.append(f'<{tag} id="{method}-{slug}" data-search-exclude>{title}</{tag}>')
            continue
        if i == 0 and line.startswith("# \\"):
            line = "# " + line[3:]  # `# \OrdersApi`: the generator's escape shows as a backslash
        line = line.replace("[[Back to top]](#) ", "").replace("[[Back to top]](#)", "")
        out.append(_escape_placeholders(_relink(_PAGE_LINK.sub(unlink, line), resolve)))
    return "\n".join(out), methods


def _sections(text: str):
    """Split the generator's README at its `## ` headings: (intro, [(title, body), …])."""
    intro, sections, fence = [], [], False
    for line in text.split("\n"):
        if line.lstrip().startswith("```"):
            fence = not fence
        if not fence and line.startswith("## "):
            sections.append((line[3:].strip(), []))
        elif sections:
            sections[-1][1].append(line)
        else:
            intro.append(line)
    return "\n".join(intro), [(title, "\n".join(body).strip()) for title, body in sections]


def _section(sections, *titles):
    """The index of the first section with one of these titles (compared in lowercase), or None."""
    for i, (title, _body) in enumerate(sections):
        if title.lower() in titles:
            return i
    return None


def _version() -> str | None:
    """The released version: the release workflow writes it to codegen/state.json before it generates."""
    state = ROOT / "codegen" / "state.json"
    return json.loads(_read(state)).get("version") if state.is_file() else None


def _models(side: str):
    """{area: [(Model, path in the repository)]} from the model source files, or None when site.json names none."""
    spec = SITE.get("models")
    if not spec:
        return None
    declares = re.compile(spec["declares"], re.M) if spec.get("declares") else None
    areas: dict[str, list[tuple[str, str]]] = {}
    for path in (ROOT / side).glob(spec["files"]):
        if path.stem in ("__init__", "mod"):
            continue
        name = path.stem
        if declares:
            # The file is not named after the model (snake_case): its first declaration is.
            m = declares.search(_read(path))
            name = m.group(1) if m else name
        areas.setdefault(path.parent.name, []).append((name, path.relative_to(ROOT).as_posix()))
    if not areas:
        raise PluginError(f"{side}/{spec['files']} matches no model source file: the models page cannot be built")
    return areas


def _side_pages(side: str, label: str, credentials: str) -> tuple[dict[str, str], list]:
    """The pages of one package ({path under the docs dir: Markdown}) and its part of the navigation."""
    about = SITE["sides"][side]
    folder = ROOT / side / PAGES
    readme = ROOT / side / README
    pages = sorted(p for p in folder.glob("*.md") if p.name != "README.md") if folder.is_dir() else []
    if not pages or not readme.is_file():
        raise PluginError(f"{side}/{PAGES} has no generated API pages: the documentation site cannot be built")
    intro, sections = _sections(_read(readme))
    texts = [(page, _read(page)) for page in pages]
    areas = _models(side)
    out: dict[str, str] = {}

    # Authorization: the section's own `###` headings are the schemes, or (other generators) the `##` sections
    # after it that the API pages link to by name.
    authorization, anchors = [], set()
    linked = {_slug(f) for _page, text in texts for f in _README_LINK.findall(text)}
    at = _section(sections, "documentation for authorization", "authorization")
    if at is not None:
        body = _prose(sections[at][1], lambda l: "" if _NAME_ANCHOR.match(l) else _escape_placeholders(l))
        authorization += ["## Authorization", "", body, ""]
        anchors.add("authorization")
        anchors.update(_slug(h) for h in re.findall(r"^### (.+?)\s*$", body, re.M))
        for title, scheme in sections[at + 1 :]:
            if _slug(title) not in linked:
                break
            authorization += [f"### {title}", "", _prose(scheme, _escape_placeholders), ""]
            anchors.add(_slug(title))

    counts, names = [], {page.name for page in pages}
    for page, text in texts:
        out[f"{side}/{page.name}"], methods = _api_page(text, side, names, anchors, areas is not None, credentials)
        counts.append((page.stem, methods))

    # The API description the generator puts under its README title, up to its own boilerplate.
    description = intro.split("\n", 1)[1] if intro.startswith("# ") and "\n" in intro else ""
    description = _BOILERPLATE.split(description, 1)[0].strip()
    description = "\n\n".join(p for p in re.split(r"\n\s*\n", description) if not _INTRO_NOISE.match(p.strip()))
    description = _prose(description, _escape_placeholders)

    version = _version()
    facts = []
    if about.get("package"):
        released = f" {version}" if version else ""
        facts.append(f"| Package | [`{about['package']}`]({about['url']}){released} on {SITE['registry']} |")
    elif version:
        facts.append(f"| Version | {version} |")
    if about.get("install"):
        facts.append(f"| Install | `{about['install'].replace('|', chr(92) + '|')}` |")
    if about.get("import"):
        facts.append(f"| Import | `{about['import']}` |")
    facts.append(f"| Source | [{side}/]({REPO}/tree/{BRANCH}/{side}) |")

    model_count = sum(len(v) for v in areas.values()) if areas else 0
    methods = f"{len(counts)} API classes, {sum(n for _, n in counts)} methods. Each class has a page with every method"
    table = "[All endpoints](endpoints.md) is one table of every method and its HTTP request."
    index = [
        f"# {label} API reference",
        "",
        description,
        "",
        "| | |",
        "|---|---|",
        *facts,
        "",
        "Install, a first call, errors, webhooks and retries are on the [home page](../index.md). Guides and the HTTP",
        f"API itself: [{LINKS[0][0]}]({LINKS[0][1]}) and the [{LINKS[1][0]}]({LINKS[1][1]}).",
        "",
        "## APIs",
        "",
        # Not every generator writes an example per method (site.json: examples).
        *(
            [f"{methods}, its", f"parameters and an example; {table}"]
            if SITE.get("examples", True)
            else [f"{methods} and its", f"parameters; {table}"]
        ),
        "",
        "| Class | Methods |",
        "|---|---|",
        *(f"| [{name}]({name}.md) | {n} |" for name, n in counts),
        "",
        "## Models",
        "",
    ]
    if model_count:
        index += [f"{model_count} model classes in {len(areas)} areas: [All models](models.md), each linked to its source.", ""]
    where = _section(sections, "where things are")
    if where is not None and sections[where][1]:
        index += [_prose(sections[where][1], _escape_placeholders), ""]
    index += authorization
    out[f"{side}/index.md"] = "\n".join(index)

    endpoints = _section(sections, "documentation for api endpoints", "api endpoints")
    if endpoints is None or not sections[endpoints][1]:
        raise PluginError(f"{side}/{README} has no 'Documentation for API Endpoints' section")
    rows = _prose(sections[endpoints][1], lambda l: _escape_placeholders(_relink(l, _from_generator_readme)))
    out[f"{side}/endpoints.md"] = f"# All {side} endpoints\n\n" + rows + "\n"

    nav = [f"{side}/index.md", {"All endpoints": f"{side}/endpoints.md"}]
    if areas:
        inside = f" in {about['modelsIn']}" if about.get("modelsIn") else ""
        models = [
            f"# {label} models",
            "",
            f"{model_count} model classes{inside}, by area. Each name links to its source file.",
            "",
        ]
        for area in sorted(areas):
            models += [f"## {area}", ""]
            models += [" · ".join(f"[`{cls}`]({REPO}/blob/{BRANCH}/{path})" for cls, path in sorted(areas[area])), ""]
        out[f"{side}/models.md"] = "\n".join(models)
        nav.append({"All models": f"{side}/models.md"})
    nav += [{page.stem: f"{side}/{page.name}"} for page in pages]
    return out, nav


def _site() -> tuple[dict[str, str], list]:
    """Every page of the site ({path under the docs dir: Markdown}) and the navigation over them."""
    pages = {
        "index.md": _prose(_read(ROOT / "README.md"), lambda l: _escape_placeholders(_relink(l, _from_readme))),
        "changelog.md": _prose(_read(ROOT / "CHANGELOG.md"), lambda l: _escape_placeholders(_relink(l, _from_readme))),
    }
    nav: list = [{"Home": "index.md"}]
    home = [line for line in pages["index.md"].split("\n") if line.startswith("## ")]
    credentials = f"../index.md#{_slug(CREDENTIALS)}" if f"## {CREDENTIALS}" in home else "index.md"
    for side, label in SIDES:
        side_pages, side_nav = _side_pages(side, label, credentials)
        pages.update(side_pages)
        nav.append({f"{label} API reference": side_nav})
    nav.append({"Changelog": "changelog.md"})
    nav += [{title: url} for title, url in LINKS]
    return pages, nav


_PAGES: dict[str, str] = {}


def on_config(config):
    global _PAGES
    _PAGES, config["nav"] = _site()
    return config


def on_files(files, config):
    for src_uri, content in _PAGES.items():
        files.append(File.generated(config, src_uri, content=content))
    log.info("crossly docs: %d pages generated from README.md, CHANGELOG.md and the seller/buyer docs", len(_PAGES))
    for side, count in sorted(_RETARGETED.items()):
        log.info("crossly docs: %s: %d authorization links to a scheme the README has no section for", side, count)
    for side, count in sorted(_UNLINKED.items()):
        log.info("crossly docs: %s: %d links to model pages that are not in the repository (text kept)", side, count)
    return files
