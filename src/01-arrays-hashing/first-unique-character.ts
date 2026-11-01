/*
Q. Given a string, return the index of the first character that doesnot repeat anywhere in the string. Return -1 if there is none.
Examples: "leetcode" -> 0; "aabb" -> -1
*/

/*
1. Clarify:-
We need to iterate through the given string to find out the first character which doesn't repeat in that string and return the index of that character. In case there is no such character, we will return -1. Even if we find more than one such character, we will still return the index of the first non-repetitive character. Some quick questions:-
    i. What are the constraints?
    ii. Do we need to consider case-sensitivity as well?

2. Examples:-
 - "leetcode" -> only non-repetitive character present is l which is at index 0, thus answer is 0.
 - "aabb" -> No non-repetitive character present thus answer is -1.
 - "" -> Empty string, thus answer is -1. (Edge case)
 - "aaaaaa" -> No non-repetitive character present thus answer is -1.
 - "z" -> only one character is present in the string which is definitely non-repetitive, thus answer is 0.

3. Brute Force:-
We will first check for the edge cases like an empty string or a string containing only one element. Then we will run a nested loop, outer one from i to n, and inner one from j = i+1 to n where we will check if any character at j matches the character at i. If there is no such str[i] for which there is a matching str[j] , I will return i else we will return -1.
 - Time Complexity -> O(n^2)
 - Space Complexity -> O(1)

4. Optimal Idea:-
 - Decision:- An optimal idea here can be that instead of using a nested loops, we will run two separate loops. One loop will be for counting and recording the frequency of each characters in an map/object. The other loop will be for finding for finding the first character with frequency 1 and returning it's index.
 - Rationale:- This will reduce the time complexity from O(n^2) to O(n). Even though we are iterating through each element twice, we are not iterating through each element n times.
 - Trade-off:- I can't think of any trade-off here. Both my solutions take space of O(n) in the worst case.

5. Pseudo Code:- 
Step 1 -> Assume an object obj = {}
Step 2 -> loop i from 0 to str.length and store the frequency of each character in obj
Step 3 -> Again loop i from 0 to str.length and return i if a character with frequency 1 is found
Step 4 -> return -1 if no character found with frequency 1.

6. Code (TypeScript):-
Brute Force:-
*/
export function firstNonRepetitiveCharacter (str: string) : number {
    if (str.length === 0) return -1;
    if (str.length === 1) return 0;
    let index = -1;
    for (let i = 0; i < str.length; i++) {
        let isRepetitive = false;
        for (let j = 0; j < str.length; j++) {
            if (i !== j && str[i] === str[j]) {
                isRepetitive = true;
                 break;
            }
        }
        if (index === -1 && !isRepetitive) {
            index = i;
            break;
        }
    }
    return index;
}

console.log(firstNonRepetitiveCharacter("aabb")); // -1
export function firstNonRepetitiveElement (str: string): number {
    let obj: Record<string, number> = {};
    for (let i = 0; i < str.length; i++) {
        obj[str[i]] = obj[str[i]] === undefined ? 1 : obj[str[i]] + 1;
    }
    for (let i = 0; i < str.length; i++) {
        if (obj[str[i]] === 1) return i;
    }

    return -1;
}
console.log(firstNonRepetitiveElement("aabcddee")); // 2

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