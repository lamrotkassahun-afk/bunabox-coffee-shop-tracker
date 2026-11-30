"use strict";

/* ============================================================
   BunaBox – Coffee Shop Order Tracker
   JavaScript Fundamentals for Backend Development (Week One)
   ============================================================ */

const LINE_WIDTH = 64;

/* ------------------------------------------------------------
   1. DATA: shop information and customer orders
   ------------------------------------------------------------ */

// Object with nested objects
const shop = {
  name: "BunaBox",
  owner: "Hana",
  location: {
    city: "Addis Ababa",
    subCity: "Bole",
    street: "Bole Road",
  },
  openingHours: {
    open: "07:00",
    close: "21:00",
  },
  currency: "ETB",
};

// Array of objects. Some orders have an optional "note"
const orders = [
  { id: 1, customer: "Abel", item: "Coffee", quantity: 2, price: 80, status: "Paid", note: "Extra sugar" },
  { id: 2, customer: "Sara", item: "Tea", quantity: 1, price: 40, status: "Paid" },
  { id: 3, customer: "Dawit", item: "Sandwich", quantity: 2, price: 120, status: "Pending", note: "No onions" },
  { id: 4, customer: "Liya", item: "Macchiato", quantity: 1, price: 100, status: "Paid" },
  { id: 5, customer: "Mahi", item: "Juice", quantity: 1, price: 90, status: "Paid" },
  { id: 6, customer: "Nahom", item: "Cake", quantity: 2, price: 70, status: "Pending", note: "Birthday candle" },
  // Extra challenge: three more orders
  { id: 7, customer: "Selam", item: "Juice", quantity: 3, price: 90, status: "Paid" },
  { id: 8, customer: "Yonas", item: "Tea", quantity: 4, price: 40, status: "Pending" },
  { id: 9, customer: "Hiwot", item: "Sandwich", quantity: 1, price: 120, status: "Paid", note: "Takeaway" },
];

/* ------------------------------------------------------------
   2. FUNCTIONS: reusable logic
   ------------------------------------------------------------ */

// Function declaration + parameter destructuring + return
function calculateOrderTotal({ quantity, price }) {
  return quantity * price;
}

// Function expression + default parameter
const formatMoney = function (amount, currency = "ETB") {
  const text = Number.isInteger(amount) ? amount : amount.toFixed(2);
  return `${text} ${currency}`;
};

// Arrow functions (small, single-purpose checks)
const isPaid = (order) => order.status === "Paid";
const isPending = (order) => order.status === "Pending";
const printLine = (char = "-", length = LINE_WIDTH) => console.log(char.repeat(length));

function printCentered(text, width = LINE_WIDTH) {
  const padding = Math.max(0, Math.floor((width - text.length) / 2));
  console.log(" ".repeat(padding) + text);
}

// Rest parameters: accepts any number of values
function sumAll(...numbers) {
  return numbers.reduce((sum, n) => sum + n, 0);
}

// CALLBACK functions: a function passed into another function
function filterOrders(list, callbackFn) {
  return list.filter(callbackFn);
}

function showOrders(list, callbackFn) {
  list.forEach(callbackFn);
}

// switch statement
function getStatusLabel(status) {
  switch (status) {
    case "Paid":
      return "Paid";
    case "Pending":
      return "Pending";
    default:
      return "Unknown";
  }
}

// Default parameter: discount is 10% unless another value is given
function applyDiscount(price, percent = 10) {
  return price - (price * percent) / 100;
}

/* ------------------------------------------------------------
   3. ANALYSIS FUNCTIONS
   ------------------------------------------------------------ */

// map(): create a new array where every order also has its total
const ordersWithTotals = orders.map((order) => ({
  ...order, // spread: copy all existing properties
  total: calculateOrderTotal(order),
}));

// Loop with let counters + if / else if
function countPaymentStatuses(list) {
  let paid = 0;
  let pending = 0;
  for (const order of list) {
    if (order.status === "Paid") {
      paid++;
    } else if (order.status === "Pending") {
      pending++;
    }
  }
  return { paid, pending };
}

// filter() + map() + reduce()
function calculateRevenue(list) {
  const totals = list.filter(isPaid).map((order) => order.total);
  return sumAll(...totals); // spread array into rest parameter
}

function calculateOutstanding(list) {
  return list.filter(isPending).reduce((sum, order) => sum + order.total, 0);
}

function calculateAverage(list) {
  const totalValue = list.reduce((sum, order) => sum + order.total, 0);
  // Truthy/falsy: 0 is falsy, so we avoid dividing by zero
  return list.length ? totalValue / list.length : 0;
}

function findMostExpensive(list) {
  return list.reduce((max, order) => (order.total > max.total ? order : max));
}

function findCheapest(list) {
  return list.reduce((min, order) => (order.total < min.total ? order : min));
}

function getUniqueItems(list) {
  return [...new Set(list.map((order) => order.item))];
}

// find(): returns the first matching order or undefined
function findCustomerOrder(list, name) {
  return list.find((order) => order.customer.toLowerCase() === name.toLowerCase());
}

// reduce(): group orders by payment status
function groupByStatus(list) {
  return list.reduce((groups, order) => {
    const key = order.status;
    groups[key] = groups[key] || [];
    groups[key].push(order.customer);
    return groups;
  }, {});
}

/* ------------------------------------------------------------
   4. PRINTING FUNCTIONS
   ------------------------------------------------------------ */

function printOrderRow({ id, customer, item, quantity, total, status, note }) {
  const idText = `#${String(id).padStart(3, "0")}`;
  const noteText = note?.trim() ?? "-"; // optional chaining + nullish coalescing
  console.log(
    `${idText.padEnd(6)}${customer.padEnd(10)}${item.padEnd(11)}` +
      `${String(quantity).padStart(3)}${String(total).padStart(8)}  ` +
      `${getStatusLabel(status).padEnd(9)}${noteText}`
  );
}

function printOrdersTable(list) {
  console.log(
    `${"Order".padEnd(6)}${"Customer".padEnd(10)}${"Item".padEnd(11)}` +
      `${"Qty".padStart(3)}${"Total".padStart(8)}  ${"Status".padEnd(9)}Note`
  );
  printLine();
  showOrders(list, printOrderRow); // callback passed to another function
  printLine();
}

function printOrderDetails(order, title) {
  const { customer, item, quantity, total, status } = order; // destructuring
  console.log(`Customer: ${customer}`);
  console.log(`Item: ${item}`);
  console.log(`Quantity: ${quantity}`);
  console.log(`Order Total: ${formatMoney(total, shop.currency)}`);
  console.log(`Payment Status: ${status}`);
}

/* ------------------------------------------------------------
   5. CONCEPT DEMOS (type coercion, truthy/falsy, spread, JSON)
   ------------------------------------------------------------ */

function demoTypeConversion() {
  const quantityFromText = "3"; // a string
  console.log(`"5" + 2     -> ${"5" + 2}   (coercion: number becomes string)`);
  console.log(`"5" * 2     -> ${"5" * 2}  (coercion: string becomes number)`);
  console.log(`Number("3") -> ${Number(quantityFromText)} (explicit conversion)`);
  console.log(`parseInt("42 ETB") -> ${parseInt("42 ETB")}`);
  console.log(`String(120) -> "${String(120)}" (${typeof String(120)})`);
  console.log(`5 == "5": ${5 == "5"} | 5 === "5": ${5 === "5"}`);
}

function demoTruthyFalsy() {
  const values = [0, "", "Coffee", null, undefined, [], NaN];
  values.forEach((value) => {
    const label = typeof value === "string" ? `"${value}"` : Array.isArray(value) ? "[]" : String(value);
    console.log(`${label.padEnd(10)} -> ${value ? "truthy" : "falsy"}`);
  });
}

function demoObjectUpdates() {
  // Access and update properties
  console.log(`Closing time before: ${shop.openingHours.close}`);
  shop.openingHours.close = "22:00";
  console.log(`Closing time after:  ${shop.openingHours.close}`);

  // Destructuring nested objects
  const { name, owner, location: { city, subCity } } = shop;
  console.log(`${name} is owned by ${owner} in ${subCity}, ${city}.`);

  // Spread: updated order WITHOUT modifying the original
  const original = ordersWithTotals[2];
  const updated = { ...original, status: "Paid" };
  console.log(`Original status: ${original.status} | Updated copy: ${updated.status}`);

  // Optional chaining on missing note
  console.log(`Note for order #2: ${ordersWithTotals[1].note?.toUpperCase() ?? "No note"}`);
}

function demoDiscount() {
  const coffeePrice = 80;
  console.log(`Coffee ${coffeePrice} ETB, default 10% off: ${applyDiscount(coffeePrice)} ETB`);
  console.log(`Coffee ${coffeePrice} ETB, 25% off:        ${applyDiscount(coffeePrice, 25)} ETB`);
}

/* ------------------------------------------------------------
   6. FINAL REPORT
   ------------------------------------------------------------ */

function generateReport() {
  const { paid, pending } = countPaymentStatuses(ordersWithTotals);
  const revenue = calculateRevenue(ordersWithTotals);
  const outstanding = calculateOutstanding(ordersWithTotals);
  const totalValue = revenue + outstanding;
  const average = calculateAverage(ordersWithTotals);
  const mostExpensive = findMostExpensive(ordersWithTotals);
  const cheapest = findCheapest(ordersWithTotals);
  const bigOrders = ordersWithTotals.filter((order) => order.quantity > 2);

  printLine("=");
  printCentered(`${shop.name} Coffee Shop`.toUpperCase());
  printCentered("DAILY REPORT");
  printLine("=");

  console.log(`\nShop: ${shop.name}`);
  console.log(`Location: ${shop.location.city} (${shop.location.subCity}, ${shop.location.street})`);
  console.log(`Owner: ${shop.owner}`);
  console.log(`Hours: ${shop.openingHours.open} - ${shop.openingHours.close}`);

  console.log("\nCUSTOMER ORDERS");
  printLine();
  printOrdersTable(ordersWithTotals);

  console.log("\nORDER SUMMARY");
  printLine();
  console.log(`Total Orders:          ${ordersWithTotals.length}`);
  console.log(`Paid Orders:           ${paid}`);
  console.log(`Pending Orders:        ${pending}`);
  console.log(`Orders with > 2 items: ${bigOrders.length}`);

  console.log("\nFINANCIAL SUMMARY");
  printLine();
  console.log(`Revenue Collected:   ${formatMoney(revenue, shop.currency)}`);
  console.log(`Outstanding Amount:  ${formatMoney(outstanding, shop.currency)}`);
  console.log(`Total Order Value:   ${formatMoney(totalValue, shop.currency)}`);
  console.log(`Average Order Value: ${formatMoney(average, shop.currency)}`);
  console.log(`Revenue if all pending paid: ${formatMoney(revenue + outstanding, shop.currency)}`);

  console.log("\nMOST EXPENSIVE ORDER");
  printLine();
  printOrderDetails(mostExpensive);

  console.log("\nCHEAPEST ORDER");
  printLine();
  printOrderDetails(cheapest);

  console.log("\nUNIQUE ITEMS ORDERED");
  printLine();
  getUniqueItems(ordersWithTotals).forEach((item) => console.log(item));

  console.log("\nCUSTOMER SEARCH");
  printLine();
  const searchName = "Liya";
  console.log(`Searching for: ${searchName}`);
  const found = findCustomerOrder(ordersWithTotals, searchName);
  if (found) {
    printOrderDetails(found);
  } else {
    console.log("No order found for this customer.");
  }
  console.log("Searching for: Kebede");
  console.log(findCustomerOrder(ordersWithTotals, "Kebede") ? "Found." : "No order found for this customer.");

  console.log("\nFILTERED ORDERS (callback functions)");
  printLine();
  const pendingOrders = filterOrders(ordersWithTotals, isPending);
  console.log(`Pending orders: ${pendingOrders.map((o) => o.customer).join(", ")}`);
  const teaOrders = filterOrders(ordersWithTotals, (order) => order.item === "Tea");
  console.log(`Tea orders:     ${teaOrders.map((o) => o.customer).join(", ")}`);
  const bigPending = filterOrders(ordersWithTotals, (o) => isPending(o) && o.total > 150);
  console.log(`Pending AND total > 150: ${bigPending.map((o) => o.customer).join(", ")}`);

  console.log("\nORDERS GROUPED BY PAYMENT STATUS");
  printLine();
  console.log(groupByStatus(ordersWithTotals));

  console.log("\nCUSTOMER NAMES & ORDER TOTALS (map)");
  printLine();
  console.log(ordersWithTotals.map((o) => o.customer));
  console.log(ordersWithTotals.map((o) => o.total));

  // ----- JSON -----
  const jsonReport = {
    shop: { name: shop.name, owner: shop.owner, city: shop.location.city },
    statistics: { totalOrders: ordersWithTotals.length, paid, pending },
    financial: { revenue, outstanding, totalValue, average: Number(average.toFixed(2)) },
  };
  const jsonString = JSON.stringify(jsonReport, null, 2); // object -> JSON string
  console.log("\nJSON REPORT (JSON.stringify)");
  printLine();
  console.log(jsonString);

  const parsed = JSON.parse(jsonString); // JSON string -> object
  console.log("\nREAD BACK (JSON.parse)");
  printLine();
  console.log(`Shop: ${parsed.shop.name}, Revenue: ${parsed.financial.revenue} ETB`);

  console.log("\nSingle order as JSON:", JSON.stringify(orders[0]));

  console.log();
  printLine("=");
  printCentered("END OF REPORT");
  printLine("=");
}

/* ------------------------------------------------------------
   7. RUN THE PROGRAM
   ------------------------------------------------------------ */

generateReport();

console.log("\n--- EXTRA DEMOS ---");
console.log("\n[Type conversion & coercion]");
demoTypeConversion();
console.log("\n[Truthy and falsy values]");
demoTruthyFalsy();
console.log("\n[Objects: access, update, destructuring, spread]");
demoObjectUpdates();
console.log("\n[Discount with default parameter]");
demoDiscount();