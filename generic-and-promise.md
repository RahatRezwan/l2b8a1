# Generics and Promise in TypeScript

## Introduction

When I first started working with TypeScript, I used to create separate interfaces for different API responses. At that time, I didn't know there was a better way to handle similar data structures. Later, I learned about Generics, and they made my code much cleaner and easier to manage.

## My Experience with Generics

I learned Generics while working on pagination and API responses at my office. Different API endpoints returned different types of data, but their response structures were almost the same. Initially, I created separate interfaces for every response. After doing this repeatedly, I became frustrated and started looking for a better solution. That's when I discovered Generic Types.

For example, instead of creating separate interfaces for users and products, I could use one generic interface:

```ts
interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}
```

Now I can reuse it for different data types:

```ts
type UserResponse = PaginatedResponse<User>;
type ProductResponse = PaginatedResponse<Product>;
```

This was really helpful because I didn't need to repeat the same structure again and again. After using Generics in real projects, I started enjoying how simple and reusable they made my code.

## How Generics Help with Promise

Promises are commonly used for asynchronous operations, such as fetching data from an API. A Promise can return different types of data depending on the request. Generics help us define exactly what type of data a Promise will return.

```ts
async function getUsers(): Promise<User[]> {
  const response = await fetch("/api/users");
  return response.json();
}
```

Here, `Promise<User[]>` tells TypeScript that this asynchronous function will return an array of users. This makes the expected return type clear and helps us get proper type checking when using the function.

## Conclusion

For me, Generics became useful when I faced a real problem in my daily work. They helped me avoid repetitive interfaces and write more reusable code. I think understanding Generics is important for writing clean and maintainable TypeScript applications.