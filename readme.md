// Ques =1 Second Largest Number
//Given an array Arr of size N,print second largest
// distinct Element from an Array
  //output:#4

function seondLargestNumber(arr){
    let largest = Number.NEGATIVE_INFINITY;
    let secondLargest=Number.NEGATIVE_INFINITY;

    for(let i=0 ;i < arr.length; i++){
        if(arr[i] >largest){
            secondLargest = largest;
            largest = arr[i];
        } else if(arr[i] !== largest && arr[i]> secondLargest){
            secondLargest = arr[i];
        }
    }
    return secondLargest

    
}
console.log(seondLargestNumber([10,5,10]))


//Rotate array by k
// Given an integer array nums,rotate the array to the right by k steps
// where k is non-negative


// nums=[1,2,3,4,5,6,7] k=3 output:[5,6,7,1,2,3,4]

function rotateArray(nums,k){
    let size= nums.length
    if(k> size){
        k = k % size;
    }

    const rotated = nums.splice(size - k ,size)
    nums.unshift(...rotated)

    return nums;
}

console.log(rotateArray([1,2,3,4,5,6,7],3)) 

//optimized solution

function rotateArrayOptimized(nums,k){
    let size= nums.length
    if(k> size){
    k = k % size;
    }
    reverse(nums,0,nums.length-1)
    reverse(nums,0,k-1)
    reverse(nums,k,nums.length-1)
}

function reverse(temp,left,right) {
    while(left < right){
        let temp = nums[left]
        nums[left++] = nums[right]
        nums[right--] = temp;
    }
}