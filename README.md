# bunabox-coffee-shop-tracker
# BunaBox – Coffee Shop Order Tracker

A console-based JavaScript program that tracks the daily orders of a small coffee shop in Addis Ababa. It stores customer orders, calculates what each customer owes, separates paid from pending payments, and prints a full daily report. It was built for the BeXpert Week One project, *JavaScript Fundamentals for Backend Development*.

There is no server, database, user interface or external package. Everything runs in the terminal with Node.js and `console.log()`.

## What the Program Does

| Area | What it handles |
|------|-----------------|
| Shop information | Name, owner, location (nested object), opening hours, currency |
| Customer orders | 9 orders, each with ID, customer, item, quantity, price, payment status and an optional note |
| Order analysis | Order totals, paid/pending counts, revenue, outstanding amount, average, most expensive and cheapest order, unique items, customer search, filters |
| Final report | Shop details, orders table, statistics, financial summary and a JSON report |

## Sample Output

This is the real output of `node main.js` (the main report section):

```
================================================================
                      BUNABOX COFFEE SHOP
                          DAILY REPORT
================================================================

Shop: BunaBox
Location: Addis Ababa (Bole, Bole Road)
Owner: Hana
Hours: 07:00 - 21:00

CUSTOMER ORDERS
----------------------------------------------------------------
Order Customer  Item       Qty   Total  Status   Note
----------------------------------------------------------------
#001  Abel      Coffee       2     160  Paid     Extra sugar
#002  Sara      Tea          1      40  Paid     -
#003  Dawit     Sandwich     2     240  Pending  No onions
#004  Liya      Macchiato    1     100  Paid     -
#005  Mahi      Juice        1      90  Paid     -
#006  Nahom     Cake         2     140  Pending  Birthday candle
#007  Selam     Juice        3     270  Paid     -
#008  Yonas     Tea          4     160  Pending  -
#009  Hiwot     Sandwich     1     120  Paid     Takeaway
----------------------------------------------------------------

ORDER SUMMARY
----------------------------------------------------------------
Total Orders:          9
Paid Orders:           6
Pending Orders:        3
Orders with > 2 items: 2

FINANCIAL SUMMARY
----------------------------------------------------------------
Revenue Collected:   780 ETB
Outstanding Amount:  540 ETB
Total Order Value:   1320 ETB
Average Order Value: 146.67 ETB
Revenue if all pending paid: 1320 ETB

MOST EXPENSIVE ORDER
----------------------------------------------------------------
Customer: Selam
Item: Juice
Quantity: 3
Order Total: 270 ETB
Payment Status: Paid

UNIQUE ITEMS ORDERED
----------------------------------------------------------------
Coffee
Tea
Sandwich
Macchiato
Juice
Cake

CUSTOMER SEARCH
----------------------------------------------------------------
Searching for: Liya
Customer: Liya
Item: Macchiato
Quantity: 1
Order Total: 100 ETB
Payment Status: Paid
```

After the report, the program also prints a filtered-orders section, orders grouped by payment status, a JSON report, and short demos of type coercion, truthy/falsy values, object updates and discounts.

### How the numbers are calculated

- **Order total** = quantity × price per item
- **Revenue collected** = sum of totals of **Paid** orders (780 ETB)
- **Outstanding amount** = sum of totals of **Pending** orders (540 ETB)
- **Total order value** = revenue + outstanding = 1320 ETB
- **Average order value** = 1320 ÷ 9 = 146.67 ETB

## Requirements Checklist

Where each assignment requirement is covered in `main.js`:

### A. Shop information
- [x] Shop name, location and owner stored in an object (`shop`)
- [x] Nested objects (`shop.location`, `shop.openingHours`)

### B. Customer orders
- [x] At least six orders in an array of objects (9 orders, including the 3 extra challenge orders)
- [x] ID, customer, item, quantity, price and payment status on every order
- [x] Optional `note` on some orders
- [x] Total per order calculated by `calculateOrderTotal()`
- [x] Orders displayed in a table by `printOrdersTable()`

### C. Order analysis
- [x] Total, paid and pending order counts
- [x] Revenue collected and outstanding amount
- [x] Average order value
- [x] Most expensive order (and cheapest order)
- [x] Unique items (`getUniqueItems()`)
- [x] Customer search (`findCustomerOrder()`)
- [x] Filtering by payment status or item (`filterOrders()`)

### D. Final report
- [x] Shop information and all orders
- [x] Order and payment statistics
- [x] Revenue and outstanding amount
- [x] Average and most expensive order
- [x] Final daily summary

## JavaScript Concepts Used

### 1. Variables, Values, Data Types, and Operators
- **const and let**: `const` is used for shop and order data. `let` is used for the counters in `countPaymentStatuses()`.
- **Data types**: strings (customer names), numbers (price, quantity), booleans (comparison results), objects (shop) and arrays (orders).
- **Arithmetic operators**: `quantity * price` in `calculateOrderTotal()`, and totals and averages in the financial summary.
- **Comparison and logical operators**: `isPaid`, `isPending`, and `isPending(order) && order.total > 150`.
- **Type conversion and coercion**: shown in `demoTypeConversion()` with `"5" + 2`, `"5" * 2`, `Number("3")`, `parseInt("42 ETB")` and `==` versus `===`.
- **Template literals**: used in every line of the report, for example `` `Owner: ${shop.owner}` ``.

### 2. Comparison, Logic, and Control Flow
- **Comparing amounts and statuses**: `findMostExpensive()`, `findCheapest()` and `order.status === "Paid"`.
- **Truthy and falsy values**: `calculateAverage()` uses `list.length ? ... : 0`, and `demoTruthyFalsy()` shows which values are truthy or falsy.
- **if / else if / else**: payment counting in `countPaymentStatuses()`, and the customer search result.
- **switch**: `getStatusLabel()`.
- **Ternary operator**: `findMostExpensive()` and `formatMoney()`.
- **Loops**: `for...of` in `countPaymentStatuses()`, and `forEach` for printing orders.

### 3. Functions and Reusable Logic
- **Function declarations**: `calculateOrderTotal()`, `applyDiscount()` and `generateReport()`.
- **Function expression**: `formatMoney`.
- **Arrow functions**: `isPaid`, `isPending` and `printLine`.
- **Parameters, arguments, default values and return**: `applyDiscount(price, percent = 10)` and `formatMoney(amount, currency = "ETB")`.
- **Variable scope**: variables are declared inside functions, so each function keeps its own values.
- **Callbacks**: `filterOrders(list, callbackFn)` and `showOrders(list, callbackFn)` receive functions as arguments.

### 4. Arrays, Objects, and Data Manipulation
- **map()**: adds a total to every order, and builds lists of customer names and order totals.
- **filter()**: finds paid orders, pending orders and tea orders.
- **find()**: searches for a customer's order in `findCustomerOrder()`.
- **forEach()**: displays all customer orders and unique items.
- **reduce()**: calculates the outstanding amount, average, most expensive order, cheapest order and status groups.
- **Array of objects**: the `orders` array holds 9 orders.
- **Objects and nested objects**: `shop.location` and `shop.openingHours`.
- **Accessing and updating properties**: `shop.openingHours.close = "22:00"` in `demoObjectUpdates()`.
- **Destructuring**: `printOrderDetails()` and the nested destructuring of `shop`.
- **Spread**: `{ ...order, total }` copies an order, and `{ ...original, status: "Paid" }` creates an updated copy without changing the original.
- **Rest**: `sumAll(...numbers)` accepts any number of values.
- **Optional chaining**: `note?.trim() ?? "-"` safely reads notes that may not exist.

### 5. Strings and JSON Data
- **String methods**: `padEnd`, `padStart`, `repeat`, `toUpperCase`, `toLowerCase`, `trim` and `join`.
- **Readable reports**: built with template literals.
- **JSON.stringify()**: converts the report object into a JSON string.
- **JSON.parse()**: converts the JSON string back into an object, and the program prints values from it.

## Extra Challenges Completed

- Added three more customer orders
- Cheapest order
- Customer with the most expensive order
- Count of orders with more than two items
- Unique products list
- Additional revenue if all pending orders were paid
- Discount function with a default parameter
- Updated order created with spread, original left unchanged
- Orders grouped by payment status
- Separate JSON report with shop, statistics and financial data

## Project Structure

```
bunabox-coffee-shop-tracker/
├── main.js
└── README.md

## How to Run

1. Install [Node.js](https://nodejs.org) and check it with `node -v`.
2. Clone the repository:
   ```
   git clone https://github.com/lamrotkassahun-afk/bunabox-coffee-shop-tracker
   ```
3. Go into the folder:
   ```
   cd bunabox-coffee-shop-tracker
   ```
4. Run the program:
   ```
   node main.js
   ```
5. Read the report in the terminal.

## Author

Lamrot Kassahun Assefa

BeXpert – JavaScript Fundamentals for Backend Development (Backend Cohort 2)