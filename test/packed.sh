set -eu

dir=$(mktemp -d "${TMPDIR:-/tmp}/temporal-fns.XXXXXXXX")
trap 'rm -rf "$dir"' EXIT
root=$PWD
tsc="$PWD/node_modules/.bin/tsc"
spec="$PWD/node_modules/temporal-spec"
pnpm pack --out "$dir/temporal-fns.tgz"
cd "$dir"
printf '{"private":true}\n' > package.json
npm install --offline --no-audit --no-fund --ignore-scripts --no-package-lock "$spec" ./temporal-fns.tgz
node "$root/scripts/test-bundles.mjs"

node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const base = 'node_modules/@frantss/temporal-fns';
const pkg = JSON.parse(readFileSync(`${base}/package.json`, 'utf8'));
assert.equal(pkg.type, 'module');
assert.equal(pkg.license, 'MIT');
assert.match(readFileSync(`${base}/LICENSE`, 'utf8'), /MIT License/);
assert.ok(pkg.dependencies['temporal-spec']);
assert.deepEqual(Object.keys(pkg.exports).sort(), ['.', './calendar']);
for (const entry of Object.values(pkg.exports)) {
  assert.ok(!('require' in entry));
}
for (const file of readdirSync(`${base}/dist`, { recursive: true })) {
  assert.doesNotMatch(file, /\.(cjs|cts)(\.map)?$/);
}
JS

cat > consumer.mts <<'TS'
import { addBusinessDays, format, type Temporal } from '@frantss/temporal-fns';
import { fromCalendarDate, toCalendarDate } from '@frantss/temporal-fns/calendar';

const friday: Temporal.PlainDateTime = fromCalendarDate(new Date(2024, 2, 1, 12));
const monday: Temporal.PlainDateTime = addBusinessDays(friday, 1);
if (format(monday, 'yyyy-MM-dd') !== '2024-03-04') throw new Error('Unexpected business day');
if (toCalendarDate(monday).getHours() !== 12) throw new Error('Unexpected calendar time');
TS

"$tsc" --strict --module NodeNext --target ES2022 --lib ES2022,ESNext.Intl consumer.mts
TZ=UTC node consumer.mjs
