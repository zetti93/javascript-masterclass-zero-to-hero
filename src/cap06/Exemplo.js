const number = (10).toFixed(2);
const string = "JavaScript".replace("a", 4);
const boolean = true.toString();
const symbol = Symbol("iterator").toString();

console.log(number);
console.log(string);
console.log(boolean);
console.log(symbol);

console.log(
  typeof function sum(a, b) {
    return a + b;
  },
);

console.log(typeof { name: "Linus Torvald" });
console.log(typeof [1, 2, 3, 4, 5, 6, 7, 8, 9]);
console.log(typeof /[a-zA-Z_$]/);
console.log(typeof new Date());
