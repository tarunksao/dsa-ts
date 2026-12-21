/*
R1. Building a Map from an array of m items, then doing n lookups. What's the total cost, and why isn't it just n?
Answer: Building a Map from an array of m items itself is O(m). Adding the n lookups after building the Map adds another O(n) to the Time complexity. Therefore the total Time Complexity becomes O(m + n). It isn't just n because when we build a Map from an array, we need to iterate through each element of the array which here is m elements.

R2. Name four basic jobs we ask of a collection. Which one is slow on an array when you do it at the start, and why?
Answer: I don't know, I have not studied anything about Collections. As far as I know, collections are not a part of JavaScript.

R3. True or false, with one line each:
 - (a) "O(1) means it runs fast." -> False, O(1) means the the cost of job will not change with the change in size of input.
 - (b) "If I search by id often and by city often, one Map keyed by id is enough" -> False, Map keyed by if will only be useful when searching by id, when searching by city, we will need a separate Map keyed by city.

Remaining gate check 1: Dry run 
Inputs -> `product = [p1 Pen, p2 Ink, p3 Pad]` and `selected = [p3, p1]`.
First line: after the `for` loop, `selectedMap` holds: `{p3: {productId: p3}, p1: {productId: p1}}`
Step 1: product being checked is {id: p1, name: Pen}, selectedMap.has(p1) returns true, data is kept, result so far [{id:p1, name: Pen}]
Step 2: product being checked is {id: p2, name: Ink}, selectedMap.has(p2) returns false, data is skipped, result so far [{id:p1, name:Pen}]
Step 3: product being checked is {id: p3, name: Pad}, selectedMap.has(p3) returns true, data is kept, result so far [{id:p1, name: Pen}, {id:p3, name: Pad}]
Step 4: loop ends, data returned is [{id:p1, name:Pen}, {id:p3, name: Pad}]

Remaining gate check 2: Debug
A teammate wrote this. The tests pass and the output is correct, but on real data (5000 products and 3000 selections) the page is slow.
*/

type Product = { id: string; name: string };
type Select = { productId: string };
function pickSelected(products: Product[], selected: Select[]): Product[] {
  return products.filter((product) => {
    const selectedIds = new Set(selected.map((s) => s.productId));
    return selectedIds.has(product.id);
  });
}

/* 
Answer of the following:
1. What is the root cause? -> On every step of filter, `const selectedIds = new Set(selected.map((s) => s.productId));` is run which creates a new Set everytime.
2. What's the actual cost in terms on n and m? Roughly how many steps is that with these sizes? -> Considering products to be of size n and selected to be of size m, the actual cost will be O(n*m) because for every iteration of products, selected gets iterated upon m times. This will result in roughly 15000 steps.
3. How would you fix it? Describe it in words or via code. -> To fix this, I would move the Set building step just before the filter step because we do not need to build a new Set on every iteration of products array. 

function pickSelected(products: Product[], selected: Select[]): Product[] {
    const selectedIds = new Set(selected.map((s) => s.productId));
    return products.filter((product) => {
        return selectedIds.has(product.id);
    });
}
*/
/*
1. From a blank file, with no peeking: write pickSelected using a Set, with good names.

type Product = { id: string; name: string };
type Select = { productId: string };
function pickSelected(products: Product[], selected: Select[]): Product[] {
  const selectedIds = new Set(selected.map((s) => s.productId));
  return products.filter((product) => selectedIds.has(product.id));
}

2. Dry run it on paper with this new input. Note anything surprising:
 - products = [p1 Pen, p2 Ink]
 - selected = [p2, p2, p9] (a duplicate, and an id that doesn't exist)
Answer:
  Step 1 -> selectedIds = {}
  Step 2 -> First element p2 -> add it to set -> {p2}
  Step 3 -> Second element p2 -> already in the set -> {p2}
  Step 4 -> Third element p9 -> Add it to set -> {p2, p9}
  Step 5 -> New array after filter = [] -> first element check selectedIds.has(p1) false -> array is still empty
  Step 6 -> [] -> selectedIds.has(p2) true -> [p2 Ink]
  Step 7 -> no more elements in products array, loop ends. return [p2 Ink].
*/