How Generics Help Build Reusable and Type-Safe Code

Introduction

Generics are one of the most powerful features in TypeScript. They allow us to write reusable code while keeping strong type safety.
Instead of writing separate functions for strings, numbers, or objects, we can write one flexible function that works for all types.

What are Generics?
Generics are like placeholders for types.
We usually use <T> to represent a type.
```ts
function getValue<T>(value: T): T {
  return value;
}

console.log(getValue<string>("Hello"));
console.log(getValue<number>(100));
```
The same function works with both strings and numbers.

Why Generics are Useful

Generics help us:
write reusable code
reduce duplication
keep strict typing
improve maintainability
```ts
function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

console.log(getFirstElement([1, 2, 3]));
console.log(getFirstElement(["a", "b", "c"]));
```
TypeScript automatically understands the return type.

Conclusion

Generics make TypeScript code flexible and reusable without losing type safety.
They help developers write cleaner and scalable applications with less repeated code.
In modern TypeScript projects, generics are essential for building reusable components and functions.
