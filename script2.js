const users = [
  {name: "Alice", age: 28, isSubscribed: true},
  {name: "Bob", age: 35, isSubscribed: false},
  {name: "Ivan", age: 32, isSubscribed: true}
];

const result = users.filter(user => user.isSubscribed && user.age > 30);
console.log(result);
