import { describe, expect, it } from "vitest";
import { firstUniqueCharBrute, firstUniqueChar } from "./first-unique-character";

describe('firstUniqueCharBrute', () => {
    it('no non-repeating character found', () => {
        expect(firstUniqueCharBrute("aabb")).toBe(-1);
    });
    it('returns -1 for an empty string', () => {
        expect(firstUniqueCharBrute("")).toBe(-1);
    });
    it('Only one character in the string', () => {
        expect(firstUniqueCharBrute("z")).toBe(0);
    });
    it('At least one non-repeating character found', () => {
        expect(firstUniqueCharBrute("aabbccdeeffgghdef")).toBe(13);
    });
    it('More than one unique characters present, still returns the first character found', () => {
        expect(firstUniqueCharBrute("leetcode")).toBe(0);
    });
    it('no non-repeating character found when repeats are not adjacent ("abab")', () => {
        expect(firstUniqueCharBrute("abab")).toBe(-1);
    });
});

describe('firstUniqueChar', () => {
    it('no non-repeating character found', () => {
        expect(firstUniqueChar("aabb")).toBe(-1);
    });
    it('returns -1 for an empty string', () => {
        expect(firstUniqueChar("")).toBe(-1);
    });
    it('Only one character in the string', () => {
        expect(firstUniqueChar("z")).toBe(0);
    });
    it('At least one non-repeating character found', () => {
        expect(firstUniqueChar("aabbccdeeffgghdef")).toBe(13);
    });
    it('More than one unique characters present, still returns the first character found', () => {
        expect(firstUniqueChar("leetcode")).toBe(0);
    });
    it('no non-repeating character found when repeats are not adjacent ("abab")', () => {
        expect(firstUniqueChar("abab")).toBe(-1);
    });
});