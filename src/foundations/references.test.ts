import { describe, expect, it } from "vitest";

describe("references", () => {
    it("copying a primitive gives an independent value", () => {
        let a = 5;
        let b = a;
        b = 10;
        expect(a).toBe(5);
    });

    it("copying an object variable shares the same object", () => {
        const x = {count: 5};
        const y = x;
        y.count = 10;
        expect(y.count).toBe(x.count);
    });

    it("Set of IDs finds a match", () => {
        const idsSet = new Set([1,2,3,4,5]);
        expect(idsSet.has(3)).toBe(true);
    });

    it("Set of Objects does not find a look alike object", () => {
        const objectsSet = new Set([{id: 1}, {id: 2}, {id: 3}]);
        expect(objectsSet.has({id: 2})).toBe(false);
    });
});