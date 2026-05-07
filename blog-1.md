How Pick and Omit Utility Types Keep Code DRY

Introduction
In TypeScript, sometimes we need different versions of the same interface. Writing separate interfaces again and again creates duplicate code and makes projects harder to maintain.

To solve this problem, TypeScript provides utility types like Pick and Omit.

These utility types help us create smaller and reusable versions of an existing interface without rewriting everything.

What is Pick?
Pick allows us to select specific properties from a larger interface.
```ts
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

type UserProfile = Pick<User, "name" | "email">;
```
Here, UserProfile only contains:
name
email
This is useful when we only need limited user information.

What is Omit?
Omit works opposite to Pick.
It removes specific properties from an interface.
```ts
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

type PublicUser = Omit<User, "password">;
```
Now PublicUser contains everything except password.
This is very useful for hiding sensitive data.

How Pick and Omit Keep Code DRY
DRY means:
Don't Repeat Yourself
Without Pick and Omit, we would need to create multiple similar interfaces manually.
Using utility types:
reduces duplicate code
makes code cleaner
improves maintainability
keeps everything connected to the main interface
If the main interface changes, all related types update automatically.

Conclusion

Pick and Omit are very helpful utility types in TypeScript.
Pick selects needed properties
Omit removes unwanted properties
They help developers write cleaner, reusable, and maintainable code while following the DRY principle.