// Given an integer array and an integer k, return the maximum average of k size contiguous subarray

// This is a fixed sliding window problem.

function maxAverageSubArray(arr: number[], k: number) {
  let sum = 0;
  let maxAvg = 0;
  // Calculate the first k length average to start things off
  for (let i = 0; i < k; i++) {
    sum += arr[i];
  }

  maxAvg = sum / k;

  for (let j = k; j < arr.length; j++) {
    sum = sum - arr[j - k] + arr[j];
    maxAvg = Math.max(maxAvg, sum / k);
  }

  return maxAvg;
}

console.log(maxAverageSubArray([8, 9, 3, 4, 5], 3));
