import { describe, expect, it } from "vitest";
import { firstNonRepetitiveCharacter, firstNonRepetitiveElement } from "./first-unique-character";

describe('firstNonRepetitiveCharacter', () => {
    it('no repetitive character found', () => {
        expect(firstNonRepetitiveCharacter("aabb")).toBe(-1);
    });
    it('Empty String', () => {
        expect(firstNonRepetitiveCharacter("")).toBe(-1);
    });
    it('Only one character in the string', () => {
        expect(firstNonRepetitiveCharacter("z")).toBe(0);
    });
    it('At least one non-repeating character found', () => {
        expect(firstNonRepetitiveCharacter("aabbccdeeffgghdef")).toBe(13);
    });
});

describe('firstNonRepetitiveElement', () => {
    it('no repetitive character found', () => {
        expect(firstNonRepetitiveElement("aabb")).toBe(-1);
    });
    it('Empty String', () => {
        expect(firstNonRepetitiveElement("")).toBe(-1);
    });
    it('Only one character in the string', () => {
        expect(firstNonRepetitiveElement("z")).toBe(0);
    });
    it('At least one non-repeating character found', () => {
        expect(firstNonRepetitiveElement("aabbccdeeffgghdef")).toBe(13);
    });
});