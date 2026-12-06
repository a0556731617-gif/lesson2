// חלק ג - מצאי את השגיאות
function add(a, b) {
  return a + b;
}
console.log("סכום:", add(2, 3));

function greeting(name) {
  return "שלום " + name;
}
console.log(greeting("דנה"));

const player = { name: "דנה", points: 10 };
function addPoints(p, amount) {
  p.points = p.points + amount;
}
addPoints(player, 1);
console.log(player.points);

const double = x => x * 2;
console.log(double(4));

const quantity = 3;
console.log(Number(quantity) + 10);