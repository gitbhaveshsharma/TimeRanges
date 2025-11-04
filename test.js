const _mod = require("./index.js");
const mergeTimeRanges = _mod && (_mod.mergeTimeRanges || _mod.default || _mod);
console.log("Test 1");
let ranges = [
  [0, 1000],
  [1500, 2500],
  [3000, 4000],
];
let threshold = 600;
console.log("Input:", JSON.stringify(ranges), "Threshold:", threshold);
console.log("Output:", mergeTimeRanges(ranges, threshold));
console.log("Expected:", JSON.stringify([[0, 4000]]));
console.log("-----------------------------------");

console.log(" Test 2");
ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500],
];
threshold = 200;
console.log("Input:", JSON.stringify(ranges), "Threshold:", threshold);
console.log("Output:", mergeTimeRanges(ranges, threshold));
console.log(
  "Expected:",
  JSON.stringify([
    [1000, 2000],
    [2500, 4100],
    [8000, 9500],
  ])
);
console.log("-----------------------------------");
