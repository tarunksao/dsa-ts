/*
Q. Given a string, return the index of the first character that doesnot repeat anywhere in the string. Return -1 if there is none.
Examples: "leetcode" -> 0; "aabb" -> -1
*/

/*
1. Clarify:-
We need to iterate through the given string to find out the first character which doesn't repeat in that string and return the index of that character. In case there is no such character, we will return -1. Even if we find more than one such character, we will still return the index of the first non-repetitive character. Some quick questions:-
    i. What's the max length?
    ii. Only lowercase a–z?

2. Examples:-
 - "leetcode" -> first non-repetitive character present is l which is at index 0, thus answer is 0.
 - "aabb" -> No non-repetitive character present thus answer is -1.
 - "" -> Empty string, thus answer is -1. (Edge case)
 - "aaaaaa" -> No non-repetitive character present thus answer is -1.
 - "z" -> only one character is present in the string which is definitely non-repetitive, thus answer is 0.

3. Brute Force:-
We will first check for the edge cases like an empty string or a string containing only one element. Then we will run a nested loop, outer one from i to n, and inner one from j = o to n where we will check if any character at j matches the character at i, we will check it for j !== i. If there is no such str[i] for which there is a matching str[j] , I will return i else we will return -1.
 - Time Complexity -> O(n^2)
 - Space Complexity -> O(1)

4. Optimal Idea:-
 - Decision:- An optimal idea here can be that instead of using a nested loops, we will run two separate loops. One loop will be for counting and recording the frequency of each characters in an map/object. The other loop will be for finding for finding the first character with frequency 1 and returning it's index.
 - Rationale:- This will reduce the time complexity from O(n^2) to O(n). Even though we are iterating through each element twice, we are not iterating through each element n times.
 - Trade-off:- The optimal version uses extra memory for the counts, and brute force uses none..

5. Pseudo Code:- 
Step 1 -> Assume an object obj = {}
Step 2 -> loop i from 0 to str.length and store the frequency of each character in obj
Step 3 -> Again loop i from 0 to str.length and return i if a character with frequency 1 is found
Step 4 -> return -1 if no character found with frequency 1.

6. Code (TypeScript):-
Brute Force:-
*/
export function firstUniqueCharBrute(str: string): number {
  for (let i = 0; i < str.length; i++) {
    let repeats = false;
    for (let j = 0; j < str.length; j++) {
      if (i !== j && str[i] === str[j]) {
        repeats = true;
        break;
      }
    }
    if (!repeats) return i;
  }
  return -1;
}

// console.log(firstUniqueCharBrute("aabb")); // -1
export function firstUniqueChar(str: string): number {
  const counts = new Map<string, number>();
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    counts.set(ch, (counts.get(ch) ?? 0) + 1);
  }
  for (let i = 0; i < str.length; i++) {
    if (counts.get(str[i]) === 1) return i;
  }
  return -1;
}
// console.log(firstUniqueChar("aabcddee")); // 2

/* 
7. Dry Run:-
str -> "aab"
obj = {}
i = 0 -> obj = {a:1}
i = 1 -> obj = {a:2}
i = 2 -> obj = {a:2, b:1}
i = 3 -> loop ends

i = 0 -> str[i] = a -> obj['a'] = 2
i = 1 -> str[i] = a -> obj ['a'] = 2
i = 2 -> str[i] = b -> obj['b'] = 1 -> return 2
Final Answer = 2.

8. Edge case:- 
"" -> -1
"z" -> 0
"aaaaaa" -> -1 // all characters are same.
"abcde" -> 0 // all unique characters.

9. Complexity:-
For optimised code, the time complexity is O(n) and space complexity is also O(n). Space complexity can be O(1) if only lower case characters are allowed in the input since in the worst case the object will contain 26 characters. However, if both Upper and Lower case characters are allowed, then the object will contain 52 characters in the worst case scenario.
*/