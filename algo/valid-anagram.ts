function isValidAnagram(s: string, t: string) {
  const counter1 = new Map();
  const counter2 = new Map();

  if (s.length !== t.length) return false;

  for (let i = 0; i < s.length; i++) {
    counter1.set(s[i], (counter1.get(s[i]) || 0) + 1);
  }

  for (let j = 0; j < s.length; j++) {
    counter2.set(t[j], (counter2.get(t[j]) || 0) + 1);
  }

  return [...counter1.entries()].every(
    ([key, value]) => counter2.get(key) === value
  );
}

console.log(isValidAnagram("anagram", "nagaram"));
