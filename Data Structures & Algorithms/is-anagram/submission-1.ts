class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (!s || !t) return false;
        if (s === t) return true;

        const tSorted = t.split('').sort().join('');
        const sSorted = s.split('').sort().join('');

        if(tSorted === sSorted) return true;
        return false;
    }
}
