/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

function mergeTimeRanges(ranges, threshold) {
  if (!ranges || ranges.length === 0) return [];

  ranges.sort((a, b) => a[0] - b[0]);

  const merged = [];
  let current = [...ranges[0]];

  for (let i = 1; i < ranges.length; i++) {
    const [nextStart, nextEnd] = ranges[i];
    const gap = nextStart - current[1];
    if (gap <= threshold) {
      current[1] = Math.max(current[1], nextEnd);
    } else {
      merged.push(current);
      current = [nextStart, nextEnd];
    }
  }
  merged.push(current);
  return merged;
}
// We are exporting the function directly so `require('./index.js')` returns the function
module.exports = mergeTimeRanges;
