// spreading an array
const arr1 = [1, 2, 3];
const arr2 = [4,5];
const combined = [...arr1, ...arr2];
console.log(combined); //[1, 2, 3, 4, 5]

// spreading an object 
const user1 = { name: "Bob", age: 30 };
const user2 = { ...user1, country: "USA" };
console.log(user2); // {name:  'Bob', ahe: 30, country: 'USA'}

// The spread operator("...") expands arrays or objects