/*Q6->Methods of Primitives 
Primitives are not objects but can acess methods as string is a primitive data type, not an object. But we can still use methods like toUpperCase() and properties like length on it.
This happens because JavaScript automatically creates a temporary String object whenever we try to access a method or property on a string. It uses that object to perform the operation and then immediately removes it.
So,
str.toUpperCase() returns "HELLO".
str.length returns 5.
 And when we write:
str.test = 5;-->JavaScript again creates a temporary object and adds the test property to it. But once that statement is finished, the temporary object is destroyed. That's why when we try to access str.test, it returns undefined.*/
