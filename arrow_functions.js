// Normal function
function add(b, c) {
    return b + c;
}

// Arrow function
const addArrow = (b, c) => b + c;

console.log(addArrow(2, 7)); // 9

/* They are shorter ways to write functions. 
They also do not bind their own "this", which is useful in callbacks.*/