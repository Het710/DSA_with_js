// Remove duplicates from sorted array
// Given an integer array nums sorted in non-decresing order, remove
// the duplicates in-place such that each unique element appears
//only once of relative order of the elements should be kept
//the same.Then return the number of unique elements in nums


// optimized approach
function uniqueElemnts(nums) {
    if (nums.length === 0) return 0;

    let i = 0; 

    for (let j = 1; j < nums.length; j++) {
        if (nums[i] !== nums[j]) {
            i++;
            nums[i] = nums[j];
        }
    }

    return i + 1;
}
console.log(uniqueElemnts([0,0,1,1,1,2,2,3,3,4]))

i=3
j=9