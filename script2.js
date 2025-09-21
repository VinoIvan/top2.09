const sales = [
  {date: "2023-10-01", item: "apple", amount: 100},
  {date: "2023-10-02", item: "banana", amount: 150},
  {date: "2023-10-03", item: "apple", amount: 200},
  {date: "2023-10-04", item: "banana", amount: 50}
];

const items = [...new Set(sales.map(sale => sale.item))];
const totalSales = items.map(item => {
  const total = sales
    .filter(sale => sale.item === item)
    .reduce((sum, sale) => sum + sale.amount, 0);
  return {item, total};
});

console.log(totalSales);