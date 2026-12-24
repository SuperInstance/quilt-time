import assert from 'node:assert/strict';
import { QuiltTime } from '../src/index.js';

// Two peers that wrote the same cell at the same tick must agree after merging.
const a = new QuiltTime();
const b = new QuiltTime();
a.set('x', 1);
b.set('x', 2);
assert.equal(QuiltTime.merge(a, b).get('x'), QuiltTime.merge(b, a).get('x'), 'merge depends on argument order');

// Merging a copy of yourself adds nothing.
assert.equal(QuiltTime.merge(a, a).history('x').length, 1, 'merge duplicated history');
console.log('merge: 2 checks passed');
