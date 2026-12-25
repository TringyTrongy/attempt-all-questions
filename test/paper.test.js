import test from 'node:test'; import assert from 'node:assert/strict'; import { existsSync, readFileSync } from 'node:fs';
import { SETS, NAMES, marks, remark, result, nextSet } from '../src/paper.js';
const all = NAMES.flatMap((s) => SETS[s]), page = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
test('four sets of seven, and every build once', () => { assert.deepEqual(NAMES.map((s) => SETS[s].length), [7, 7, 7, 7]); assert.equal(new Set(all.map((q) => q[0])).size, 28); });
test('four different options, one right, one reason', () => { for (const [n, , q, o, r, why] of all) { assert.equal(new Set(o).size, 4, n); assert.ok(o[r] && q.endsWith('?') || q.includes('?'), n); assert.ok(why.length > 20, n); } });
test('no letter is the lucky one', () => { for (const s of NAMES) { const c = [0, 0, 0, 0]; SETS[s].forEach((q) => c[q[4]]++); assert.ok(Math.max(...c) <= 2, `${s} ${c}`); } });
test('every build has a picture and is on the syllabus', () => { for (const [n] of all) { assert.ok(existsSync(new URL(`../media/p/${n}.webp`, import.meta.url)), n); assert.ok(page.includes(`https://tringytrongy.github.io/${n}/`), n); } });
test('marking', () => { for (const s of NAMES) { const right = SETS[s].map((q) => q[4]); assert.equal(marks(s, right), 7); assert.match(remark(s, right), /Full/); const one = right.slice(); one[3] = (one[3] + 1) % 4; assert.equal(marks(s, one), 6); assert.ok(remark(s, one).includes(SETS[s][3][1])); assert.equal(marks(s, []), 0); } assert.equal(result('b', []), 'Set B: 0 out of 7.'); assert.equal(nextSet('d'), 'a'); });
