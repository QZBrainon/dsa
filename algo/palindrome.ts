function isPalindrome(s: string, left: number, right: number) {
  while (left < right) {
    if (s[left] !== s[right]) {
      return false;
    }
    left++;
    right--;
  }

  return true;
}

function isPalindromeWithoutOneChar(s: string) {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    if (s[left] !== s[right]) {
      return (
        isPalindrome(s, left + 1, right) || isPalindrome(s, left, right - 1)
      );
    }
    left++;
    right--;
  }
  return true;
}

// console.log(isPalindromeWithoutOneChar("aba"));
// console.log(isPalindromeWithoutOneChar("abc"));
// console.log(isPalindromeWithoutOneChar("xracecar"));
// console.log(isPalindromeWithoutOneChar("racecarx"));

function palindromeNumber(x: number) {
  let stringfiedNumber = x.toString();
  let left = 0;
  let right = stringfiedNumber.length - 1;

  while (left < right) {
    if (stringfiedNumber[left] !== stringfiedNumber[right]) return false;
    left++;
    right--;
  }
  return true;
}

console.log(palindromeNumber(121));
console.log(palindromeNumber(-121));
