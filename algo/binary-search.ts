// Given a sorted array of integers, find the index of the found target in the array. Return -1 if not found

/* 
How to solve it:

1. Define the indexes of the starting pointer and the ending pointer of the array. 0 and arr.length - 1.
2. Start a while loop while the starting pointer is less than or equal to the ending pointer.
3. Calculate the middle index of the array INSIDE the loop, because we need a new mid index every iteration.
4. If the middle index is equal to the target, return the index.
5. If the middle index is less than the target, we move the starting pointer to the middle index + 1. Why + 1? Because we already checked the middle index.
6. If the middle index is greater than the target, we move the ending pointer to the middle index - 1. Why - 1? Because we already checked the middle index.
7. If the middle index is not equal to the target, we continue the loop.

*/

function binarySearch(arr: number[], target: number) {
  let start = 0;
  let end = arr.length - 1;

  while (start <= end) {
    let mid = Math.floor((start + end) / 2);

    if (arr[mid] === target) return mid;
    if (arr[mid] < target) start = mid + 1;
    if (arr[mid] > target) end = mid - 1;
  }

  return -1;
}

// const arr = [1];
// const t = 2;

// console.log(binarySearch(arr, t));

// Return the index of where the target would be if it was in the array
function binarySearchII(arr: number[], target: number) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    if (arr[mid] > target) right = mid - 1;
  }

  return left;
}

console.log(binarySearchII([1, 3, 5, 6], 5));
console.log(binarySearchII([1, 3, 5, 6], 2));
console.log(binarySearchII([1, 3, 5, 6], 7));
console.log(binarySearchII([1, 3, 5, 6], 0));
console.log(binarySearchII([1], 0));
