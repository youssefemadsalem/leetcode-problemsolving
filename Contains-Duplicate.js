1/**
2 * @param {number[]} nums
3 * @return {boolean}
4 */
5var containsDuplicate = function(nums) {
6    // Create a Set from the array
7    const uniqueNums = new Set(nums);
8    
9    // Compare the size of the Set vs the length of the Array
10    return uniqueNums.size !== nums.length;
11};