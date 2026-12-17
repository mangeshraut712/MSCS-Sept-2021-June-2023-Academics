const assert = require("node:assert/strict");
const {change} = require("./station.js");
let stock = 3;
for (const target of [2, 1, 0, 0]) assert.equal(stock = change(stock, -1), target);
for (const target of [1, 2, 3, 3]) assert.equal(stock = change(stock, 1), target);
assert.throws(() => change(3, 9), RangeError);
console.log("Bike rental bounds passed");
