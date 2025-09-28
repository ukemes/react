class Car {
    constructor(brand,year){
        this.brand = brand;
        this.year = year;
    }

    display() {
        return `${this.brand} was made in ${this.year}`;
    }
}

const myCar = new Car("Honda", 2021);
console.log(myCar.display()); // Toyota was made in 2021

/* They are templates for creating objects. 
They left you define properties and methods for objects in a structured way. */