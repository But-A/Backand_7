// დავალება 1 - ობიექტის მეთოდი

const rectangle = {
  width: 10,
  height: 5,

  getArea: function () {
    return this.width * this.height;
  },

  getPerimeter: function () {
    return 2 * (this.width + this.height);
  },
};

console.log("ფართობი:", rectangle.getArea());
console.log("პერიმეტრი:", rectangle.getPerimeter());

// დავალება 2 - ობიექტების მასივი

const people = [
  { name: "Giorgi", age: 21 },
  { name: "Nika", age: 19 },
  { name: "Mariam", age: 25 },
  { name: "Lika", age: 30 },
];

// 1. სახელების დაბეჭდვა forEach-ით

people.forEach(function (person) {
  console.log(person.name);
});

// 2. სახელების მიღება map-ით

const names = people.map(function (person) {
  return person.name;
});

console.log(names);

// 3. ასაკების ჯამის გამოთვლა reduce-ით

const totalAge = people.reduce(function (sum, person) {
  return sum + person.age;
}, 0);

console.log("ასაკების ჯამი:", totalAge);

// დავალება 3 - filter + reduce

const products = [
  { title: "Mouse", price: 15 },
  { title: "Keyboard", price: 45 },
  { title: "USB Cable", price: 7 },
  { title: "Headphones", price: 29.9 },
  { title: "Webcam", price: 52 },
];

// 1. გავფილტროთ პროდუქტები, რომლებიც 20$-ზე ძვირია

const expensiveProducts = products.filter(function (product) {
  return product.price > 20;
});

console.log("20$-ზე ძვირი პროდუქტები:", expensiveProducts);

// 2. დავითვალოთ გაფილტრული პროდუქტების ფასების ჯამი

const totalPrice = expensiveProducts.reduce(function (sum, product) {
  return sum + product.price;
}, 0);

console.log("ფასების ჯამი:", totalPrice);

// დავალება 4 - ობიექტების დალაგება

const movies = [
  { title: "Inception", year: 2010 },
  { title: "Interstellar", year: 2014 },
  { title: "Memento", year: 2000 },
  { title: "Tenet", year: 2020 },
];

// 1. დალაგება ზრდადობით

const ascending = [...movies].sort(function (a, b) {
  return a.year - b.year;
});

console.log("ზრდადობით:", ascending);

// 2. დალაგება კლებადობით

const descending = [...movies].sort(function (a, b) {
  return b.year - a.year;
});

console.log("კლებადობით:", descending);

// 3. ორიგინალი მასივი

console.log("ორიგინალი მასივი:", movies);

// დავალება 5 - ყველაზე ძვირი ლეპტოპის პოვნა

const laptops = [
  { model: "Dell XPS 13", price: 1800 },
  { model: "MacBook Pro 14", price: 2499 },
  { model: "Lenovo ThinkPad X1", price: 2100 },
  { model: "Asus Zephyrus G14", price: 1999 },
];

// 1. პირველი გზა - sort()

const sortedLaptops = [...laptops].sort(function (a, b) {
  return b.price - a.price;
});

console.log("Sort:", sortedLaptops[0].model, sortedLaptops[0].price);

// 2. მეორე გზა - reduce()

const mostExpensive = laptops.reduce(function (max, laptop) {
  if (laptop.price > max.price) {
    return laptop;
  }

  return max;
}, laptops[0]);

console.log("Reduce:", mostExpensive.model, mostExpensive.price);

// დავალება 6 - რა დაიბეჭდება?

const obj = { name: "giorgi", age: 44 };

obj.name = "luka";

console.log(obj.name);

let word = "lika";

word[0] = "n";

console.log(word);

// ახსნა:
// ობიექტის თვისების შეცვლა შესაძლებელია,
// ამიტომ obj.name შეიცვალა "luka"-თი.
// სტრინგი immutable ტიპია, ანუ მისი სიმბოლოების
// პირდაპირ შეცვლა შეუძლებელია, ამიტომ word დარჩა "lika".

// დავალება 7 - გამოძახებების რიგი

function one() {
  console.log(1);
  two();
}

function two() {
  console.log(2);
  three();
}

function three() {
  console.log(3);
}

one();

console.log(4);

// დავალება 8 - Callback

function calculate(a, b, callback) {
  return callback(a, b);
}

// 1. შეკრება

const sum = calculate(4, 5, function (x, y) {
  return x + y;
});

console.log("შეკრება:", sum);

// 2. გამრავლება

const multiply = calculate(4, 5, function (x, y) {
  return x * y;
});

console.log("გამრავლება:", multiply);

// 3. მეტის პოვნა

const bigger = calculate(4, 5, function (x, y) {
  return x > y ? x : y;
});

console.log("მეტი რიცხვი:", bigger);

// დავალება 9 - setTimeout

console.log("დაწყება");

setTimeout(function () {
  console.log("ტაიმერი ჩაირთო");
}, 2000);

console.log("დასასრული");

// ახსნა:
// setTimeout არ აჩერებს კოდის შესრულებას.
// JavaScript ჯერ ასრულებს დანარჩენ კოდს,
// ხოლო 2 წამის შემდეგ ასრულებს setTimeout-ის ფუნქციას.

// დავალება 10 - setInterval

let count = 5;

const timer = setInterval(function () {
  console.log(count);

  count--;

  if (count === 0) {
    console.log("დასრულდა!");
    clearInterval(timer);
  }
}, 1000);

// დავალება 11 - Fetch

async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");

  const users = await res.json();

  users.forEach(function (user) {
    console.log("სახელი:", user.name);
    console.log("Email:", user.email);
    console.log("ქალაქი:", user.address.city);
    console.log("--------------------");
  });
}

getUsers();

// დავალება 12 - ბონუსი

async function getTodos() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");

  const todos = await res.json();

  // შესრულებული დავალებები
  const completed = todos.filter(function (todo) {
    return todo.completed === true;
  });

  // შეუსრულებელი დავალებები
  const notCompleted = todos.filter(function (todo) {
    return todo.completed === false;
  });

  console.log("შესრულებულია:", completed.length);

  console.log("არ არის შესრულებული:", notCompleted.length);
}

getTodos();
