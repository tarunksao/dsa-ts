import { describe, expect, it } from "vitest";
import { pickSelected } from "./pick-selected";

describe("pick selected", () => {
    it("keeps only products whose id is selected", () => {
        const products = [
            {id: "p1", name: "Pen"},
            {id: "p2", name: "Ink"},
            {id: "p3", name: "Pad"},
        ]
        const selected = [{productId: "p1"}, {productId: "p3"}];
        expect(pickSelected(products, selected)).toEqual([{id: "p1", name: "Pen"},{id: "p3", name: "Pad"}])
    });
    it("ignores duplicate selections of the same product", () => {
        const products = [
            {id: "p1", name: "Pen"},
            {id: "p2", name: "Ink"},
        ];
        const selected = [{productId: "p2"},{productId: "p2"}];
        expect(pickSelected(products, selected)).toEqual([
            {id: "p2", name: "Ink"},
        ]);
    });

    it("ignores the selected ids which are not in products", () => {
        const products = [
            {id: "p1", name: "Pen"},
            {id: "p2", name: "Ink"},
        ];
        const selected = [{productId: "p9"}];
        expect(pickSelected(products, selected)).toEqual([]);
    })

    it("returns empty array if nothing is selected", () => {
        const products = [
            {id: "p1", name: "Pen"},
            {id: "p2", name: "Ink"},
        ];
        expect(pickSelected(products, [])).toEqual([]);
    });
});