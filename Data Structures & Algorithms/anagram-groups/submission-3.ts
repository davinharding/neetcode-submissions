class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        if (strs.length === 1) return [strs];

        let map = new Map();

        for(let str of strs) {
            const strSorted = str.split('').sort().join('');
            map.has(strSorted) ? map.get(strSorted).push(str) : map.set(strSorted, [str]);
        }

        return Array.from(map.values())
    }
}
