function Animal() {}

Animal.prototype.speak = function () {
    return "Animal speaking";  
};

function Dog(name) {
    this.name = name;
}

Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

Dog.prototype.bark = function () {
    return "Woof!"; 
};

// testing
let d = new Dog("buddy");

console.log(d.bark()); 
console.log(d.speak());  
