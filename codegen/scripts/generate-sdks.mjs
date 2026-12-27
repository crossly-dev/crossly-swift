#!/usr/bin/env node
/**
 * Generate the Crossly SDKs for every target language, from the OpenAPI specs.
 *
 *   node scripts/generate-sdks.mjs                 everything
 *   node scripts/generate-sdks.mjs --lang python   one language
 *   node scripts/generate-sdks.mjs --api buyer     one API
 *   node scripts/generate-sdks.mjs --list          what would be built
 *
 * ── TWO APIS × N LANGUAGES ───────────────────────────────────────────
 * Crossly is two APIs with two principals — a seller PAT does not
 * authenticate the buyer surface and vice versa — so each language gets two
 * packages, exactly as TypeScript does (@crossly/sdk and @crossly/buyer-sdk).
 * One merged client per language would have half its methods 401 for whatever
 * credential the caller holds, and no amount of documentation fixes that.
 *
 * ── WHERE THIS RUNS ──────────────────────────────────────────────────
 * On GitHub Actions in each language's own public repo, crossly-dev/crossly-<lang>:
 * tools/sdk-repo/seed.mjs copies this script, its helpers and the webhook
 * verifiers into the repo's codegen/, and the repo's release workflow fetches the
 * live specs from crossly.net/openapi, regenerates, tests and releases itself
 * with build provenance. Layout differences are handled by CROSSLY_SPEC_DIR (default
 * packages/api/openapi) and by accepting either `<api>.openapi.json` or
 * `<api>.json` as the spec file name.
 *
 * ── WHY THE GENERATOR IS PINNED TO 5.4.0 ─────────────────────────────
 * The workflow runs it on Java 8. Generator 6.x and 7.x are compiled for Java
 * 11+ and die with UnsupportedClassVersionError before reading the spec. 5.4.0
 * is the last line that runs on 8, and it only speaks OpenAPI 3.0 — which is
 * why emit-openapi.ts emits 3.0.3 rather than 3.1. Every compile check so far
 * was made against 5.4.0 output; OPENAPI_GENERATOR_VERSION overrides the pick.
 *
 * Dart is the exception: its repo's workflow sets OPENAPI_GENERATOR_VERSION to a 7.x release on a newer JDK
 * (tools/sdk-repo/langs/dart.mjs), because only that line writes null-safe Dart.
 *
 * Raise both together when the toolchain moves: the pin here and the `openapi`
 * version in emit-openapi.ts are one decision, not two.
 *
 * ── GENERATED CODE IS NOT EDITED ─────────────────────────────────────
 * Everything under sdks/ is output. Fixing a generated client by hand means
 * the fix disappears on the next run and nobody knows why. If output is wrong,
 * the spec is wrong — change the route's schema, re-emit, regenerate.
 * The few scripted post-steps below (model folders, go mod tidy, one dart
 * cast) run on every generation, so they are part of the output, not edits.
 */
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync, readdirSync, readFileSync, cpSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { LAYOUT, sdkPackageName, tidyGeneratedDocs, whereThingsAre } from './sdk-layout.mjs';
import { modelAreas, shardModels } from './sdk-shard.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SPEC_DIR = process.env.CROSSLY_SPEC_DIR
  ? resolve(process.env.CROSSLY_SPEC_DIR)
  : join(ROOT, 'packages', 'api', 'openapi');
const OUT_ROOT = join(ROOT, 'sdks');

/**
 * The generator JAR is invoked DIRECTLY, not through
 * @openapitools/openapi-generator-cli.
 *
 * The npm wrapper resolves its JAR version from an `openapitools.json` found
 * relative to cwd — and that resolution behaves differently depending on the
 * shell. Run from bash it honoured the pin; run through `execSync` (which uses
 * cmd.exe on Windows) it silently fell back to the latest 7.x JAR, which needs
 * Java 11 and died with UnsupportedClassVersionError. Same command, same cwd,
 * different answer. A build step that depends on which shell invoked it is not
 * a build step.
 *
 * `java -jar` has no such ambiguity: the version is the file path.
 */
const JAR_DIR = join(ROOT, '.tools');

/**
 * Generator 6+ requires Java 11. 5.4.0 is the last line that runs on Java 8,
 * and it only speaks OpenAPI 3.0 — which is why emit-openapi.ts emits 3.0.3.
 * Picked from the runtime rather than pinned, so a machine with a modern JDK
 * gets the better generator without editing this file.
 */
function pickGeneratorVersion() {
  let raw = '';
  try {
    raw = execSync('java -version 2>&1', { encoding: 'utf8' });
  } catch {
    console.error('No `java` on PATH. OpenAPI Generator is a Java program — install a JDK (11+ preferred).');
    process.exit(1);
  }
  // "1.8.0_503" → 8;  "17.0.9" → 17
  const m = raw.match(/version "(\d+)(?:\.(\d+))?/);
  const major = m ? (m[1] === '1' ? Number(m[2]) : Number(m[1])) : 8;
  if (process.env.OPENAPI_GENERATOR_VERSION) return { version: process.env.OPENAPI_GENERATOR_VERSION, java: major };
  return major >= 11 ? { version: '7.25.0', java: major } : { version: '5.4.0', java: major };
}

const MAVEN = (v) =>
  `https://repo1.maven.org/maven2/org/openapitools/openapi-generator-cli/${v}/openapi-generator-cli-${v}.jar`;

/**
 * The two APIs. `id` prefixes the package name; `spec` is the emitted file.
 */
const specFile = (id) =>
  [`${id}.openapi.json`, `${id}.json`].find((f) => existsSync(join(SPEC_DIR, f))) ?? `${id}.json`;
const APIS = [
  { id: 'seller', spec: specFile('seller'), blurb: "a seller's store — listings, crossposting, orders" },
  { id: 'buyer', spec: specFile('buyer'), blurb: "a shopper's own cart, orders, wishlists and offers" },
];

/**
 * Target languages.
 *
 * Ordered by who actually integrates with a reselling API. PHP ranks higher
 * than it usually would because the WooCommerce/WordPress seller base is
 * large, and Java/C# lower because enterprise integrators tend to arrive last.
 */
const LANGUAGES = [
  { id: 'python', generator: 'python', pkgOpt: 'packageName' },
  { id: 'php', generator: 'php', pkgOpt: 'invokerPackage' },
  { id: 'go', generator: 'go', pkgOpt: 'packageName' },
  { id: 'ruby', generator: 'ruby', pkgOpt: 'gemName' },
  { id: 'java', generator: 'java', pkgOpt: 'invokerPackage' },
  { id: 'csharp', generator: 'csharp-netcore', pkgOpt: 'packageName' },
  { id: 'rust', generator: 'rust', pkgOpt: 'packageName' },

  // ── Mobile and JVM-adjacent ────────────────────────────────────────
  // Kotlin and Swift are here because a reselling app is a phone app more
  // often than it is a server, and a seller building one should not have to
  // hand-roll an HTTP layer.
  { id: 'kotlin', generator: 'kotlin', pkgOpt: 'packageName' },
  { id: 'swift', generator: 'swift5', pkgOpt: 'projectName' },
  { id: 'dart', generator: 'dart', pkgOpt: 'pubName' },

  // ── Runtimes the hand-written TS SDK does not serve ────────────────
  // @crossly/sdk targets Node and browsers. `typescript-fetch` has no Node
  // dependency at all, which is what Cloudflare Workers, Deno and Bun need —
  // and those are where an awful lot of small integrations actually run.
  { id: 'typescript-fetch', generator: 'typescript-fetch', pkgOpt: 'npmName' },

  // ── Server languages with real ecommerce presence ──────────────────
  { id: 'elixir', generator: 'elixir', pkgOpt: 'packageName' },
];

const argv = process.argv.slice(2);
const only = (flag) => {
  const i = argv.indexOf(flag);
  return i === -1 ? null : argv[i + 1];
};
const onlyLang = only('--lang');
const onlyApi = only('--api');
const LIST = argv.includes('--list');

const langs = onlyLang ? LANGUAGES.filter((l) => l.id === onlyLang) : LANGUAGES;
const apis = onlyApi ? APIS.filter((a) => a.id === onlyApi) : APIS;

if (!langs.length) {
  console.error(`unknown language: ${onlyLang}. Known: ${LANGUAGES.map((l) => l.id).join(', ')}`);
  process.exit(2);
}

/**
 * Package-path options beyond the package name, per language.
 *
 * Java's generator defaults its packages to `org.openapitools.client.api` /
 * `.model` whatever `invokerPackage` says, so every published class sat under
 * `org/openapitools/client/` — another project's namespace. Setting them puts
 * the code under `net/crossly/{api,model}` (buyer: `net/crossly/buyer/…`).
 * This CHANGES Java import paths; there has been no Maven release yet, which
 * is the cheapest time to do it. Every other language already nests its
 * models and APIs under the package name (Go cannot — see sdk-layout.mjs).
 */
function packageOptions(lang, api) {
  if (lang.id === 'java') {
    const pkg = packageName(lang, api);
    return [`apiPackage=${pkg}.api`, `modelPackage=${pkg}.model`];
  }
  // Without it the runtime types `fetch` as `GlobalFetch`, a lib type
  // TypeScript removed in 3.6 — the client did not compile on any current tsc.
  if (lang.id === 'typescript-fetch') return ['typescriptThreePlus=true'];
  // camelCase enum entries named `value` / `name` clash with the enum class's
  // own `value` property and `name` — Kotlin refused a dozen spatial and vault
  // enums whose wire values are literally "value" and "name".
  if (lang.id === 'kotlin') return ['enumPropertyNaming=UPPERCASE'];
  // Go writes enum constants unprefixed by default, so two enums that both
  // hold `date` declared `DATE` twice in one package.
  // The template's pubspec otherwise says `homepage: 'homepage'`, which pub.dev refuses outright.
  if (lang.id === 'dart') {
    return [
      'pubHomepage=https://github.com/crossly-dev/crossly-dart',
      // pub.dev links and verifies the package against the folder that holds its pubspec (a 7.x option; 5.4.0 ignores it).
      `pubRepository=https://github.com/crossly-dev/crossly-dart/tree/main/${api.id}`,
      `pubDescription=Crossly ${api.id} API client for Dart (generated from the OpenAPI spec)`,
    ];
  }
  // gitUserId/gitRepoId: the template otherwise writes `module github.com/GIT_USER_ID/GIT_REPO_ID`. Each client is
  // its own module in a subdirectory of crossly-dev/crossly-go (tags seller/vX.Y.Z), so the module path names it.
  if (lang.id === 'go') {
    return ['enumClassPrefix=true', 'gitHost=github.com', 'gitUserId=crossly-dev', `gitRepoId=crossly-go/${api.id}`];
  }
  return [];
}

/**
 * What the generator writes besides the client itself.
 *
 * Off: a test stub per model and per API (`modelTests`, `apiTests`) — ~2,700
 * files per client asserting nothing, each a placeholder that instantiates
 * the model and stops — and a doc page per model (`modelDocs`), another
 * ~2,700 that restate the model's fields. Together they were two thirds of
 * every client and pushed `docs/` and `test/` past the 1,000 entries GitHub
 * will list. The API doc pages stay: one per API group, a usage example per
 * method, which is the documentation people actually read. `tidyGeneratedDocs`
 * fixes the links that pointed at the dropped pages.
 *
 * `--global-property` is the 5.x spelling (formerly `-D` system properties);
 * 7.x accepts the same.
 */
const GLOBAL_PROPERTIES = 'apiTests=false,modelTests=false,modelDocs=false';

/**
 * The 5.4.0 go template writes a go.sum that is missing entries for its own
 * go.mod (golang.org/x/oauth2), so `go build` in the published repo stops at
 * "missing go.sum entry" before compiling a line. `go mod tidy` writes the real
 * one. Without a Go toolchain the client is still written, with a warning —
 * the regen workflow installs Go for exactly this.
 */
function tidyGoModule(dir) {
  try {
    execSync('go mod tidy', { cwd: dir, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' });
  } catch (err) {
    console.log(
      `\n  ! go mod tidy failed in ${dir} (${String(err.message).split('\n')[0]}) — go.sum is the template's, incomplete`,
    );
  }
}

/**
 * The 5.4.0 dart template deserialises a list of free-form values — a field
 * typed `List<Map<String, Object>>` or `List<Object>` — with
 * `Map.listFromJson(…)` / `Object.listFromJson(…)`, which do not exist, so the
 * client did not analyse. No spec shape avoids it (an array of maps, of `{}`,
 * of `additionalProperties: true` all come out the same), and loosening the
 * spec would cost every other language its types. So the one call is
 * rewritten to the cast the template uses for a list of strings. Scoped to
 * that exact call on a declared list field; anything else is left alone.
 *
 * The null-safe template (7.x, which Dart is on) still writes the call. There a decoded JSON object is a
 * Map<String, dynamic>, which is NOT a Map<String, Object>, so a list of free-form objects gets a cast view per
 * element (`List.cast` alone compiles and then throws on the first element read).
 */
function castDartFreeFormLists(dir) {
  const walk = (d) =>
    readdirSync(d, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.dart') ? [join(d, e.name)] : [],
    );
  let changed = 0;
  for (const file of walk(join(dir, 'lib', 'model'))) {
    const text = readFileSync(file, 'utf8');
    if (!/\b(Map|Object)\.listFromJson\(/.test(text)) continue;
    const declared = new Map([...text.matchAll(/^\s+List<(.+)>\?? (\w+);$/gm)].map((m) => [m[2], m[1]]));
    const next = text.replace(/\b(\w+): (?:Map|Object)\.listFromJson\(json\[r'([^']+)'\]\)/g, (whole, field, key) => {
      const element = declared.get(field);
      if (!element) return whole;
      changed += 1;
      const map = element.match(/^Map<String, (.+)>$/);
      const items = map
        ? `.map((e) => (e as Map).cast<String, ${map[1]}>()).toList(growable: false)`
        : `.cast<${element}>()`;
      return `${field}: json[r'${key}'] is List ? (json[r'${key}'] as List)${items} : const []`;
    });
    if (next !== text) writeFileSync(file, next);
  }
  return changed;
}

/**
 * The same template deserialises a map of maps — a field typed
 * `Map<String, Map<String, X>>` (UpdateListingRequest.overrides: platform →
 * field → value) — with `X.mapFromJson(json[…])`, which reads ONE level and
 * returns `Map<String, X>`: a type error, and `Object.mapFromJson` (does not
 * exist) when the values are free-form. No spec shape short of dropping the
 * inner map avoids it, so the call is rewritten to read both levels with the
 * template's own per-level helper. Scoped to that call on a declared field.
 */
function castDartNestedMaps(dir) {
  const walk = (d) =>
    readdirSync(d, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.dart') ? [join(d, e.name)] : [],
    );
  let changed = 0;
  for (const file of walk(join(dir, 'lib', 'model'))) {
    const text = readFileSync(file, 'utf8');
    if (!text.includes('.mapFromJson(json[')) continue;
    const declared = new Map(
      [...text.matchAll(/^\s+Map<String, Map<String, (\w+)>>\?? (\w+);$/gm)].map((m) => [m[2], m[1]]),
    );
    const next = text.replace(/\b(\w+): (\w+)\.mapFromJson\(json\[r'([^']+)'\]\)/g, (whole, field, cls, key) => {
      const inner = declared.get(field);
      if (!inner || (cls !== inner && cls !== 'Object')) return whole;
      changed += 1;
      const value = inner === 'Object' ? '(v as Map).cast<String, Object>()' : `${inner}.mapFromJson(v)`;
      return `${field}: json[r'${key}'] is Map ? (json[r'${key}'] as Map).map((k, v) => MapEntry('$k', ${value})) : const {}`;
    });
    if (next !== text) writeFileSync(file, next);
  }
  return changed;
}

/**
 * The null-safe dart template (generator 6+) writes a pubspec that is looser than the code it sits on:
 *   sdk   `>=2.17.0 <4.0.0`, but the client it writes uses http's AbortableRequest (http 1.5, which needs Dart 3.4)
 *   http  `>=0.13.0 <2.0.0`, same reason: below 1.5.0 the generated api_client.dart does not compile
 *   intl  `any`, which `dart pub publish` warns about (a dependency needs a version constraint)
 * pub.dev scores a package by analysing it on the LOWEST versions its pubspec allows, so each bound is the lowest
 * one the generated code really compiles on (check-dart.sh analyses on those too). A line the template no longer
 * writes fails the generation instead of shipping an unpinned pubspec.
 */
function pinDartPubspec(dir) {
  const file = join(dir, 'pubspec.yaml');
  let text = readFileSync(file, 'utf8');
  for (const [key, value] of [
    ['sdk', '>=3.4.0 <4.0.0'],
    ['http', '>=1.5.0 <2.0.0'],
    ['intl', '>=0.19.0 <1.0.0'],
  ]) {
    const line = new RegExp(`^(  ${key}): .*$`, 'm');
    if (!line.test(text)) throw new Error(`Error: dart pubspec.yaml has no "${key}:" line to pin`);
    text = text.replace(line, `$1: '${value}'`);
  }
  writeFileSync(file, text);
}

/**
 * The 5.4.0 typescript-fetch generator names an operation's parameter
 * interface `<OpId>Request`. When a model already has that name (the request
 * body of `updateSourceSyncLocation` is `UpdateSourceSyncLocationRequest`) it
 * renames the interface — and the inline enums of that operation's
 * parameters — to `<OpId>Operation…`, but the interface's field still names
 * the enum by the OLD name, so `tsc` stops at "Cannot find name
 * 'UpdateSourceSyncLocationPlatformEnum'". Only an operation with both the
 * collision and an inline enum parameter hits it. The renamed enum is given
 * back the name every reference uses; anything else is left alone.
 */
function fixTsCollidedParamEnums(dir) {
  const apis = join(dir, 'src', 'apis');
  if (!existsSync(apis)) return 0;
  let changed = 0;
  for (const name of readdirSync(apis).filter((f) => f.endsWith('.ts'))) {
    const file = join(apis, name);
    const before = readFileSync(file, 'utf8');
    let text = before;
    const defined = new Set([...text.matchAll(/^export enum (\w+)/gm)].map((m) => m[1]));
    const used = new Set([...text.matchAll(/:\s*(\w+Enum)\b/g)].map((m) => m[1]));
    for (const def of defined) {
      const m = def.match(/^(\w+)Operation(\w+Enum)$/);
      const want = m && `${m[1]}${m[2]}`;
      if (!want || defined.has(want) || !used.has(want)) continue;
      text = text.replace(new RegExp(`\\b${def}\\b`, 'g'), want);
      changed += 1;
    }
    if (text !== before) writeFileSync(file, text);
  }
  return changed;
}

/**
 * The release version written into every package manifest. Each SDK repo's release workflow sets
 * CROSSLY_SDK_VERSION (from its codegen/VERSION, bumped by the spec diff); a local run stays 0.1.0.
 * The generators disagree on the option's name (python/go/rust/csharp/elixir `packageVersion`, java/kotlin/php
 * `artifactVersion`, ruby `gemVersion`, swift `podVersion`, dart `pubVersion`, typescript `npmVersion`), and
 * each ignores the names it does not know, so all of them are passed.
 */
const SDK_VERSION = process.env.CROSSLY_SDK_VERSION || '0.1.0';
if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(SDK_VERSION)) {
  console.error(`CROSSLY_SDK_VERSION must be semver, got ${SDK_VERSION}`);
  process.exit(2);
}
function versionOptions(v) {
  return ['packageVersion', 'artifactVersion', 'gemVersion', 'podVersion', 'pubVersion', 'npmVersion'].map(
    (k) => `${k}=${v}`,
  );
}

/** `crossly` / `crossly_buyer` — see `sdkPackageName` in sdk-layout.mjs. */
const packageName = (lang, api) => sdkPackageName(lang.id, api.id);

/**
 * `--webhooks-only` refreshes just the hand-written verifiers.
 *
 * Regenerating 24 clients takes ten minutes of JVM startup to deliver a file
 * copy. The verifier changes far more often than the spec does, and a ten
 * minute wait to fix a typo in it is how a step stops being run.
 */
const WEBHOOKS_ONLY = argv.includes('--webhooks-only');

const jobs = WEBHOOKS_ONLY ? [] : [];
if (!WEBHOOKS_ONLY) for (const api of apis) for (const lang of langs) jobs.push({ api, lang });

if (LIST) {
  console.log('');
  for (const { api, lang } of jobs) {
    console.log(`  sdks/${lang.id}/${api.id}   ${lang.generator}  ${packageName(lang, api)}`);
  }
  console.log(`\n  ${jobs.length} package(s)\n`);
  process.exit(0);
}

for (const spec of WEBHOOKS_ONLY ? [] : apis) {
  if (!existsSync(join(SPEC_DIR, spec.spec))) {
    console.error(
      `Missing ${spec.spec}. Run \`pnpm --filter @crosslister/api openapi\` first — the\n` +
        'specs are generated from the route tree, not hand-written.',
    );
    process.exit(1);
  }
}

mkdirSync(OUT_ROOT, { recursive: true });
mkdirSync(JAR_DIR, { recursive: true });

const { version: GEN_VERSION, java: JAVA_MAJOR } = pickGeneratorVersion();
const JAR = join(JAR_DIR, `openapi-generator-cli-${GEN_VERSION}.jar`);

if (!WEBHOOKS_ONLY && !existsSync(JAR)) {
  // The npx wrapper caches the same JARs, but under a hashed path that changes
  // with the cache. Fetching to a known location makes the toolchain a file we
  // control rather than something we hope is still there.
  console.log(`  fetching openapi-generator ${GEN_VERSION} (Java ${JAVA_MAJOR} detected)…`);
  const res = await fetch(MAVEN(GEN_VERSION));
  if (!res.ok) {
    console.error(`  could not download the generator: HTTP ${res.status} from Maven Central`);
    process.exit(1);
  }
  writeFileSync(JAR, Buffer.from(await res.arrayBuffer()));
}

console.log(`  generator ${GEN_VERSION} on Java ${JAVA_MAJOR}\n`);

/**
 * Per-language spec adjustments: the generator reads a normalized COPY of the spec, never the published one, and
 * only for the languages listed here. Each entry works around one generator behaviour; the spec itself stays
 * correct for everyone else.
 *
 *   java    `x-group-parameters` on every operation: the okhttp-gson template then emits a request builder,
 *           `listings.listListings().page(1).limit(25).execute()`, instead of one positional argument per
 *           parameter. Positional calls broke every caller (and the repo's own examples) each time the API added a
 *           query parameter; a builder only gains a setter.
 *   rust    the same extension: each operation takes one `<Op>Params` struct (`ListListingsParams { page:
 *           Some(1), ..Default::default() }`) instead of positional `Option`s, for the same reason.
 *   kotlin  no `default` on array schemas: the 5.4.0 kotlin model template renders an array default as
 *           `arrayListOf(null, …)` (ArrayList<Nothing?>), which does not compile against a List<Item>?. The API
 *           applies the same default when the field is omitted, so the client loses nothing.
 *   csharp  three shapes the 5.4.0 csharp-netcore templates do not compile (crossly-csharp's 11-30 release and
 *           the forced release after it):
 *           - a oneOf/anyOf with an array or a value-type (boolean, number, integer) member. The union template
 *             names each member's getter after its type, so an array gives `GetList<string>()` (CS1001/CS1026,
 *             `CreateStoreSettingImportRequestFamilies`), and null-checks each constructor argument with
 *             `?? throw`, which a bool or decimal cannot take (CS0019, `UpdateListingRequestOverridesValueValue`).
 *             Such a union becomes an untyped value (`object`) whose description lists what it accepts. The API's
 *             emitter already inlines unions with no object member (generator-shapes.ts inlineScalarUnions); this
 *             covers the ones mixing an object with such a member, which the emitter keeps.
 *           - a `pattern` on a `format: uuid` string: the model is a Guid and the validator runs Regex.Match on
 *             it (CS1503). Guid parsing already validates the value, so the pattern goes.
 *           - an `integer` with no format whose bounds pass int32 (`maximum: 9007199254740991`, 1e10 cents): the
 *             property is an int and the bound a constant that does not fit (CS0221). Such an integer is int64.
 */
const groupParameters = (spec) => {
  let n = 0;
  for (const item of Object.values(spec.paths ?? {})) {
    for (const [verb, op] of Object.entries(item ?? {})) {
      if (!['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace'].includes(verb) || !op) continue;
      op['x-group-parameters'] = true;
      n++;
    }
  }
  return `${n} operation(s) with grouped parameters`;
};
const SPEC_NORMALIZERS = {
  java: groupParameters,
  rust: groupParameters,
  kotlin(spec) {
    let n = 0;
    const walk = (o) => {
      if (Array.isArray(o)) return o.forEach(walk);
      if (!o || typeof o !== 'object') return;
      if (o.type === 'array' && 'default' in o) {
        delete o.default;
        n++;
      }
      for (const v of Object.values(o)) walk(v);
    };
    walk(spec);
    return `${n} array default(s) dropped`;
  },
  csharp(spec) {
    const schemas = spec.components?.schemas ?? {};
    const target = (m) => (typeof m?.$ref === 'string' ? schemas[m.$ref.split('/').pop()] : m);
    const kind = (m) => {
      const s = target(m) ?? {};
      if (s.type === 'array') return `an array of ${target(s.items)?.type ?? 'value'}`;
      if (Array.isArray(s.enum)) return s.enum.map((v) => JSON.stringify(v)).join(' | ');
      return s.type ?? (s.properties ? 'an object' : 'a value');
    };
    const UNCOMPILABLE = new Set(['array', 'boolean', 'number', 'integer']);
    // The untyped replacement for a union the template cannot compile, or null to keep it.
    const untyped = (s) => {
      const members = s?.oneOf ?? s?.anyOf;
      if (!Array.isArray(members) || !members.some((m) => UNCOMPILABLE.has(target(m)?.type))) return null;
      const list = `Accepts ${members.map(kind).join(', or ')}.`;
      const description = typeof s.description === 'string' ? `${s.description} ${list}` : list;
      return { description, ...(s.nullable === true ? { nullable: true } : {}) };
    };
    const replaced = new Map();
    for (const [name, s] of Object.entries(schemas)) {
      const u = untyped(s);
      if (u) replaced.set(name, u);
    }
    for (const name of replaced.keys()) delete schemas[name];
    let unions = replaced.size;
    let patterns = 0;
    let int64 = 0;
    const INT32 = 2147483647;
    const walk = (o) => {
      if (Array.isArray(o)) return o.forEach(walk);
      if (!o || typeof o !== 'object') return;
      if (o.type === 'string' && o.format === 'uuid' && 'pattern' in o) {
        delete o.pattern;
        patterns++;
      }
      if (
        o.type === 'integer' &&
        !o.format &&
        [o.maximum, o.minimum].some((b) => typeof b === 'number' && Math.abs(b) > INT32)
      ) {
        o.format = 'int64';
        int64++;
      }
      for (const [k, v] of Object.entries(o)) {
        if (k === 'example' || k === 'examples' || k === 'default' || k === 'enum') continue;
        const name = typeof v?.$ref === 'string' ? v.$ref.split('/').pop() : null;
        const inline = name && replaced.has(name) ? structuredClone(replaced.get(name)) : untyped(v);
        if (inline) {
          if (!name) unions++;
          o[k] = inline;
        } else walk(v);
      }
    };
    walk(spec.paths);
    walk(spec.components);
    return `${unions} union(s) made untyped, ${patterns} uuid pattern(s) dropped, ${int64} integer(s) made int64`;
  },
};
let normalizedDir = null;
function specPathFor(lang, api) {
  const original = join(SPEC_DIR, api.spec);
  const normalize = SPEC_NORMALIZERS[lang.id];
  if (!normalize) return { path: original, note: '' };
  const spec = JSON.parse(readFileSync(original, 'utf8'));
  const note = normalize(spec);
  normalizedDir ??= mkdtempSync(join(tmpdir(), 'crossly-spec-'));
  const path = join(normalizedDir, `${lang.id}-${api.spec}`);
  writeFileSync(path, JSON.stringify(spec));
  return { path, note };
}

const results = [];
const areaMaps = new Map();
const areasFor = (api) => {
  if (!areaMaps.has(api.id)) areaMaps.set(api.id, modelAreas(join(SPEC_DIR, api.spec)));
  return areaMaps.get(api.id);
};

for (const { api, lang } of jobs) {
  const out = join(OUT_ROOT, lang.id, api.id);
  const label = `${lang.id}/${api.id}`;
  process.stdout.write(`  ${label.padEnd(20)} `);

  // Wiped rather than merged: a stale file from a route that no longer exists
  // is a method that 404s, and the generator will not remove it for us.
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });

  const props = [
    `${lang.pkgOpt}=${packageName(lang, api)}`,
    ...versionOptions(SDK_VERSION),
    ...packageOptions(lang, api),
  ].join(',');

  // execSync with a quoted string, NOT execFileSync(..., {shell:true}).
  // On Windows the latter re-joins the argv array through cmd.exe and mangles
  // it — every one of the 14 jobs failed that way while the identical command
  // typed by hand succeeded, which is a miserable thing to debug.
  const input = specPathFor(lang, api);
  const cmd = [
    `java -jar "${JAR}"`,
    'generate',
    `-i "${input.path}"`,
    `-g ${lang.generator}`,
    `-o "${out}"`,
    '--skip-validate-spec',
    `--global-property ${GLOBAL_PROPERTIES}`,
    `--additional-properties "${props}"`,
  ].join(' ');

  try {
    // The version is the JAR path above; every path in `cmd` is absolute.
    execSync(cmd, {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      // The generator logs one INFO line per file it writes. At ~1,650
      // component schemas that is ~2.4 MB for one python client — past
      // execSync's 1 MB default, which kills the JVM mid-write with ENOBUFS
      // and reports every job FAILED with no Java error to show, while the
      // identical command typed by hand exits 0.
      maxBuffer: 256 * 1024 * 1024,
    });
    // Models into product-area folders before the README is written — see sdk-shard.mjs.
    shardModels(lang.id, out, areasFor(api));
    if (lang.id === 'go') tidyGoModule(out);
    if (lang.id === 'dart') {
      castDartFreeFormLists(out);
      castDartNestedMaps(out);
      if (Number(GEN_VERSION.split('.')[0]) >= 6) pinDartPubspec(out);
    }
    if (lang.id === 'typescript-fetch') fixTsCollidedParamEnums(out);
    const reduced = tidyGeneratedDocs(out, whereThingsAre(lang.id, api.id, packageName(lang, api)));
    results.push({ label, ok: true });
    console.log(
      `ok${input.note ? `  (spec: ${input.note})` : ''}${reduced ? `  (${reduced} links to dropped model pages reduced to text)` : ''}`,
    );
  } catch (err) {
    // Java's real complaint is in the middle of the output, not at the end —
    // the tail is always a Node stack from the CLI wrapper, which says nothing.
    const all = `${err.stdout ?? ''}\n${err.stderr ?? ''}`;
    const real =
      all.match(/Exception in thread[^\n]*/)?.[0] ??
      all.match(/^\s*(Error|Caused by)[^\n]*/m)?.[0] ??
      String(err.message).split('\n')[0];
    results.push({ label, ok: false, msg: real.trim().slice(0, 170) });
    console.log('FAILED');
  }
}

/**
 * Copy the hand-written webhook verifier into each language's output.
 *
 * ── WHY IT IS COPIED AND NOT GENERATED ───────────────────────────────
 * Webhook verification is not in the OpenAPI spec and cannot be — it is a
 * signing scheme, not an endpoint — so the generator has no way to produce it.
 * Without this every generated client can CALL the API and cannot verify a
 * single thing the API sends back, which is the half that has security
 * consequences.
 *
 * ── WHY IT LANDS IN sdks/<lang>/webhooks/ ────────────────────────────
 * Because `sdks/<lang>/seller` and `sdks/<lang>/buyer` are wiped on every run.
 * A hand-written file inside either would vanish on the next regeneration and
 * nobody would know why. `webhooks/` is a sibling the wipe never touches, and
 * it is one copy rather than two because verification is the same regardless
 * of which API sent the event.
 *
 * Source of truth is integrations/webhooks/<lang>/. Edit there.
 */
function copyWebhookPort(langId) {
  const from = join(ROOT, 'integrations', 'webhooks', langId);
  if (!existsSync(from)) return false;

  const to = join(OUT_ROOT, langId, 'webhooks');
  rmSync(to, { recursive: true, force: true });
  mkdirSync(to, { recursive: true });

  for (const entry of readdirSync(from, { withFileTypes: true })) {
    // Conformance runners and build output are development artefacts of THIS
    // repo, not something a consumer of the SDK needs.
    // Dev artefacts of THIS repo, not something an SDK consumer needs: the
    // conformance runners, build output, and lockfiles for a crate they will
    // vendor rather than build here.
    if (entry.name.startsWith('_')) continue;
    if (['target', 'checkvectors', 'tests', 'Cargo.lock', '__pycache__'].includes(entry.name)) continue;
    if (/^(check_vectors|CheckVectors|check-vectors)/.test(entry.name)) continue;
    cpSync(join(from, entry.name), join(to, entry.name), { recursive: true });
  }

  // The vectors ship too: somebody forking a port should be able to prove it
  // still agrees without reverse-engineering what "correct" means.
  cpSync(join(ROOT, 'integrations', 'webhooks', 'test-vectors.tsv'), join(to, 'test-vectors.tsv'));
  return true;
}

let withWebhooks = 0;
for (const lang of langs) {
  if (copyWebhookPort(lang.id)) withWebhooks += 1;
}
console.log(`\n  webhook verifier copied into ${withWebhooks}/${langs.length} language(s)`);

const failed = results.filter((r) => !r.ok);

console.log('');
console.log(`  ${results.length - failed.length}/${results.length} generated`);
if (failed.length) {
  console.log('');
  for (const f of failed) console.log(`  ! ${f.label}: ${f.msg}`);
  console.log('');
}

// A generated-code README, so nobody edits the output by hand.
writeFileSync(
  join(OUT_ROOT, 'README.md'),
  [
    '# Generated SDKs',
    '',
    '**Everything in this directory is generated. Do not edit it by hand** — a manual',
    'fix disappears on the next run and nobody will know why.',
    '',
    'If a client is wrong, the SPEC is wrong. Fix the route schema, re-emit, regenerate:',
    '',
    '```bash',
    'pnpm --filter @crosslister/api openapi   # derive + emit (the CI generate lane does this for you)',
    '# each crossly-dev/crossly-<language> repo picks up the deployed spec and releases itself',
    '```',
    '',
    'The published clients are the `crossly-dev/crossly-<language>` repos, each written only by',
    'its own release workflow. A copy here is a snapshot (`node scripts/generate-sdks.mjs` still works',
    'locally with Java 8+, but nothing requires it).',
    '',
    '## Two APIs, two packages per language',
    '',
    'Crossly is two APIs with two principals. A seller Personal Access Token does not',
    'authenticate the buyer surface, and a buyer OAuth token does not authenticate the',
    "seller's — same human, one account. So each language ships a `seller` and a",
    '`buyer` client, exactly as TypeScript does with `@crossly/sdk` and',
    '`@crossly/buyer-sdk`.',
    '',
    '| language | seller | buyer |',
    '|---|---|---|',
    ...LANGUAGES.map((l) => `| ${l.id} | \`sdks/${l.id}/seller\` | \`sdks/${l.id}/buyer\` |`),
    '',
    '## Where things are',
    '',
    'Each client is one directory, `sdks/<language>/<seller|buyer>`, with its own README.',
    'Inside it:',
    '',
    '| language | API classes | models | API reference pages |',
    '|---|---|---|---|',
    ...LANGUAGES.map((l) => {
      const at = LAYOUT[l.id](packageName(l, APIS[0]), 'seller');
      const c = (p) => (p ? (p.startsWith('`') ? p : `\`${p}\``) : '—');
      return `| ${l.id} | ${c(at.apis)} | ${c(at.models)} | ${c(at.docs)} |`;
    }),
    '',
    '(Seller paths shown; the buyer client swaps in its own package name.)',
    '',
    'Models are grouped one folder per product area — the word after the verb in the',
    'model name, so `GetVaultLendResponse` is under `vault/` — which keeps every',
    'folder under the 1,000 entries GitHub will list. Go, where a folder is a package,',
    'gets one `model_<area>.go` file per area instead.',
    '',
    'There are no per-model doc pages and no generated test stubs: both were',
    'placeholders, two thirds of every client, and buried the code. The spec dedupes',
    'shapes, so a type several endpoints share is ONE model, named after where it',
    'first appears (`GetOrderResponse`, `ListOrdersItem`) or, for small shared shapes',
    'such as `{ ok }`, after its fields (`OkResponse`).',
    '',
    '## Known limits',
    '',
    'Every published operation has a typed response, derived from the TypeScript types',
    'by `derive-response-schemas.mts` (`check-openapi-complete` enforces it). Single',
    'resources come back in the `{ data }` envelope the API actually sends; collections',
    'as `{ data, pagination?, meta? }`. Every method has typed errors.',
    '',
    'Generator is pinned to 5.4.0 (run on Java 8); that line speaks OpenAPI 3.0, which',
    'is why the specs are emitted as 3.0.3.',
    '',
    '## Where generation runs',
    '',
    "On free GitHub Actions in each language's own public repo, `crossly-dev/crossly-<language>`:",
    'its release workflow fetches the deployed specs from crossly.net/openapi, regenerates both',
    "clients, tests them with that language's toolchain and releases with build provenance.",
    'Seeded and re-seeded from `tools/sdk-repo/` (`node tools/sdk-repo/seed.mjs`).',
    '',
  ].join('\n'),
);

process.exit(failed.length ? 1 : 0);
