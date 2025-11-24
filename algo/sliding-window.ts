// Longest substring without repeating characters

// Given a string s, return the length of the longest substring of that string that does not contain repeated characters

// Example: "abcabcbb" -> "abc" -> returns 3
// Example: "bbbbbb" -> "b" -> returns 1
// Example: "pwwkew" -> "wke" -> returns 3

function longestSubstring(s: string): number {
  let left = 0;
  let max = 0;
  const seen = new Set<string>();

  for (let right = 0; right < s.length; right++) {
    // While we have a duplicate, remove from left
    while (seen.has(s[right])) {
      seen.delete(s[left]);
      left++;
    }

    // Now s[right] is not in set, add it
    seen.add(s[right]);
    max = Math.max(max, right - left + 1);
  }

  return max;
}

// console.log(longestSubstring("abcabcbb"));
// console.log(longestSubstring("bbbbbb"));
// console.log(longestSubstring("pwwkew"));

// Fixed sized window:

// Given an array of integers and an integer k, calculate the maximum sum possible in the k size subarray

function maxSumOfKSize(nums: number[], k: number) {
  // Calculate the first k size sum
  let sum = 0;
  for (let i = 0; i < k; i++) {
    sum += nums[i];
  }

  for (let i = k; i < nums.length; i++) {
    let temp = sum;
    temp -= nums[i - k];
    temp += nums[i];
    sum = Math.max(sum, temp);
  }
  return sum;
}

console.log(maxSumOfKSize([1, 2, 3, 4, 5, 6], 3));

/*
Problem: Longest Repeating Character Replacement
You are given a string s and an integer k. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most k times.

Return the length of the longest substring containing the same letter you can get after performing the above operations.
Example 1:

Input: s = "ABAB", k = 2
Output: 4
Explanation: Replace the two 'A's with 'B's (or vice versa) to get "BBBB" or "AAAA"

Example 2:

Input: s = "AABABBA", k = 1
Output: 4
Explanation: Replace one 'B' to get "AAAAABBA", substring "AAAA" has length 4
Or replace one 'A' to get "AABBBBA", substring "BBBB" has length 4

Example 3:

Input: s = "AAAA", k = 2
Output: 4
Explanation: Already all same character

Example 4:

Input: s = "ABBB", k = 2
Output: 4
Explanation: Replace 'A' with 'B' to get "BBBB"

Constraints:

1 <= s.length <= 100,000
s consists of only uppercase English letters
0 <= k <= s.length
*/

function longestRepeatingCharacterReplacement(s: string, k: number) {
  let left = 0;
}
