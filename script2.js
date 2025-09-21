const books = [
  {title: "1984", author: "George Orwell"},
  {title: "To Kill a Mockingbird", author: "Harper Lee"}
];
const book = books.find(b => b.title === "1984");
console.log(book);