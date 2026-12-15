class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        let map = {};
        for(let i = 0; i < nums.length; i++)  {
            const complement = target - nums[i];
            if(map[complement] != null) {
                return [map[complement], i];
            }
            map[nums[i]] = i;
        }
        return [];
    }
}
