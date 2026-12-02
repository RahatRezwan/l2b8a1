# Type vs Interface in TypeScript

## Introduction

When I started working with TypeScript in my first job, one question confused me: when should I use `type` and when should I use `interface`? Both seemed to do almost the same thing, especially when defining object properties.

## My Experience

I remember asking myself which one I should use in real projects. After understanding the basic difference, I started using `interface` almost everywhere. Whenever I needed to define an object, its properties, or a data structure, I would simply choose `interface` without thinking much about `type`.

Later, I realized that both have their own purposes. Using `interface` everywhere is not necessarily wrong, but I was missing some useful features of type aliases.

## Understanding the Difference

An interface is commonly used to describe the structure of an object.

```ts
interface User {
  name: string;
  age: number;
}
```

We can create the same structure using a type alias:

```ts
type User = {
  name: string;
  age: number;
};
```

One interesting feature of interfaces is declaration merging. If we declare the same interface more than once, TypeScript combines them.

```ts
interface User {
  name: string;
}

interface User {
  age: number;
}
```

On the other hand, type aliases support unions and intersections.

```ts
type Status = "active" | "inactive";

type Admin = User & { role: string };
```

However, we can achieve something similar to intersection types using interfaces and `extends`:

```ts
interface Admin extends User {
  role: string;
}
```

Since I was already comfortable with interfaces, I often preferred using `extends` when combining object structures.

## When Should We Use Them?

I prefer using interfaces for object structures and class contracts. For union types, tuples, and other complex type combinations, type aliases are more useful. For combining object interfaces, `extends` is also a clean option.

## Conclusion

Both `type` and `interface` are important in TypeScript. After working with both, I learned that choosing the right one depends on the situation. We do not need to use one everywhere just because we are more comfortable with it.