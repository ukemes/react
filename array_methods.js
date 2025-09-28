const numbers = [1, 2, 3, 4, 5];

// map > transformers each element
const doubled = numbers.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// filter > keeps only watching values
const even = numbers.filter(n => n % 2 === 0);
console.log(even); //[2, 4]

// reduce > reduces to a single value
const sum = numbers.reduce((acc, n) => acc + n, 0);
console.log(sum); // 15

// They have a built-in method for manipulation