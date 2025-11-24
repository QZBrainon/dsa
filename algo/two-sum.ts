// Given an array of integers and a target integer, return the index of two elements that sum up to the target

/*
How to solve it:

1. Create a map to store the checked elements.
2. Iterate through the array.
3. For each element, subtract the target from the current array element. This gives us a complement.
4. Check if the complement exists in the map, if it does, return map.get(complement) and the current index.
5. If the complement does not exist, add the current element to the map as a key to the map and its index as the value.
6. If the complement does not exist, return -1.


Basically, what we are doing is tranfering the array's complements into a map with their indexes as values. A complement is the target - array element. If we find a complement in the map, it means we have found two elements that sum up to the target.
*/

function twoSum(arr: number[], target: number) {
  const checked = new Map();

  for (let i = 0; i < arr.length; i++) {
    const complement = target - arr[i];
    if (checked.has(complement)) {
      return [checked.get(complement), i];
    } else {
      checked.set(arr[i], i);
    }
  }
}

const a = [4, 3, 2, 1, 5];
const target = 9;

console.log(twoSum(a, target));
