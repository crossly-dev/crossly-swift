#!/usr/bin/env bash
# Python's replacement for check.sh:   bash codegen/ci/check-python.sh <seller|buyer>
#
# Finishes the generated package's metadata (setup.py and the PyPI README: see
# codegen/integrations/extras/python/finish.mjs), then installs its requirements, compiles it and imports every
# module (catches a bad cross-folder import the sharding wrote).
set -euo pipefail
dir="$1"
ci="$(cd "$(dirname "$0")" && pwd)"

echo "::group::finish python $dir"
node "$ci/../integrations/extras/python/finish.mjs" "$dir"
echo "::endgroup::"

cd "$dir"
echo "::group::check python in $dir"
python -m pip install -q -r requirements.txt
pkg=$(sed -n 's/^NAME = "\(.*\)"/\1/p' setup.py | tr - _)
python -m compileall -q "$pkg" >/dev/null
python - "$pkg" <<'PY'
import importlib, pkgutil, sys
pkg = importlib.import_module(sys.argv[1])
n = 0
for m in pkgutil.walk_packages(pkg.__path__, pkg.__name__ + '.'):
    importlib.import_module(m.name)
    n += 1
print(f'imported {n} modules')
PY
echo "::endgroup::"
echo "python $dir OK"
