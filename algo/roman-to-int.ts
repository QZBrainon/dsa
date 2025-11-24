// Given a roman numeral string (XVII, IX, IV, VIII, etc), write a function that converts the roman string into an integer

// I: 1
// V: 5
// X: 10
// L: 50
// C: 100
// D: 500
// M: 1000

// s contains only the characters ('I', 'V', 'X', 'L', 'C', 'D', 'M').
// It is guaranteed that s is a valid roman numeral in the range [1, 3999].

const ROMAN_MAP = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

function romanToInt(s: string) {
  const chars = s.split("");
  let sum = 0;

  for (let i = 0; i < chars.length; i++) {
    const element = chars[i];
    if (element === "I" && (chars[i + 1] === "V" || chars[i + 1] === "X")) {
      sum -= ROMAN_MAP[element];
    } else if (
      element === "X" &&
      (chars[i + 1] === "L" || chars[i + 1] === "C")
    ) {
      sum -= ROMAN_MAP[element];
    } else if (
      element === "C" &&
      (chars[i + 1] === "D" || chars[i + 1] === "M")
    ) {
      sum -= ROMAN_MAP[element];
    } else {
      sum += ROMAN_MAP[element];
    }
  }
  return sum;
}

console.log(romanToInt("MCMXCIV"));
