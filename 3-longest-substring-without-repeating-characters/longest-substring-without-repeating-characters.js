/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    let maxLen = 0;
    const map = new Map();

    for (let rightIdx = 0, leftIdx = 0; rightIdx < s.length; rightIdx++) {

        if (map.has(s[rightIdx])) {
            leftIdx = Math.max(map.get(s[rightIdx]), leftIdx);
        }

        maxLen = Math.max(maxLen, rightIdx - leftIdx + 1);

        map.set(s[rightIdx], rightIdx + 1);
    }

    return maxLen;
};