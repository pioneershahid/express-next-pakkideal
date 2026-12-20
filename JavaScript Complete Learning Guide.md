# JavaScript: Consolidated Learning Guide
https://www.youtube.com/watch?v=K4dDEGWfq18
https://www.youtube.com/watch?v=2bFF8yd-G00
https://www.youtube.com/watch?v=xKOyDDuQSVY

**Based on three Coding to Go video transcripts:** (1) JavaScript basics, (2) All the JavaScript You Need in 2026, and (3) Learn These JavaScript Concepts Before React.

**Goal:** Learn the concepts in dependency order, understand *what*, *why*, and *how*, and be ready to read React code. Examples use a small product catalogue. This is a study guide, not a verbatim transcript.

## Study JavaScript with DealPakki

Use React and Next.js to study how the browser renders and updates the UI. Use the Express API to study JavaScript modules, HTTP, async code, and database access on Node.js. Begin with a single product-listing request so every concept has a place in a flow you can follow.

### Trace one request from the browser to DynamoDB and back

1. Open the [storefront](DealPakki-FrontEnd/app/page.tsx), then the [product-list component](DealPakki-FrontEnd/components/ProductListings/index.tsx). Find where it constructs `GET /api/v1/products/all/5` from `NEXT_PUBLIC_BACKEND_ENDPOINT`.
2. Read [app.js](DealPakki-Backend/app.js) to see how Express adds CORS and JSON middleware and mounts the product router at `/api/v1/products`. Find `/all/:pagination/` in [products.js](DealPakki-Backend/routes/products.js). Predict the values of `page`, `Limit`, and `startIndex` for page 5.
3. Follow the `await` on the DynamoDB scan. The route optionally sorts by price, slices the requested page, and maps the records into a response with an `_id` and an array-valued `s3_url`. Compare the table key in [database.tf](DealPakki-InfraCore/database.tf) with the key used in the React list.

## 3. Clarification: Product Identification Across the Application

Understanding how a product is uniquely identified across
the database, backend and frontend.

### Backend Product Identifier

In the backend product routes:

```javascript
Key: { ProductID: id }
```

This identifies the specific product record in DynamoDB.

### Frontend Product Identifier

In the frontend Products component:

```jsx
<React.Fragment key={product._id}>
```

This helps React distinguish individual product cards when
displaying or updating the website.

### Differences Between Product Identifiers

| Key | Purpose |
|---|---|
| `ProductID` | Identifies a record in DynamoDB. |
| `_id` | Product identifier expected by the frontend. |
| React `key` | Helps React distinguish individual product cards. |
| `productId` | Passed to ProductCard for navigation. |

### Linkage Between Database and Frontend Identifiers

In the backend product routes:

```javascript
_id: p._id || p.ProductID
```

This ensures that the product contains an `_id` before
being returned to the frontend.

If `_id` does not exist, the backend uses `ProductID`.

In the frontend Products component:

```jsx
<React.Fragment key={product._id}>
```

The frontend uses the returned `_id` to identify each
product in the React list.

The same identifier is passed to ProductCard:

```jsx
productId={product._id}
```

In ProductCard:

```javascript
router.push(`/product/${productId}`);
```

This uses the product identifier to navigate to the
individual product details page.

### Product Identifier Flow

```text
DynamoDB
ProductID: "prod-001"
        |
        v
Backend Product Routes
_id: p._id || p.ProductID
        |
        v
Frontend Products
key={product._id}
        |
        v
ProductCard
productId={product._id}
        |
        v
Product Details Page
/product/prod-001
```

### Understanding the Terraform Database Configuration

Open the following file:

[database.tf](DealPakki-InfraCore/database.tf)

Search for:

```hcl
hash_key
```

Based on the backend code, the expected products table
configuration would contain something similar to:

```hcl
hash_key = "ProductID"

attribute {
    name = "ProductID"
    type = "S"
}
```

> Note: This is an expected configuration based on the
> backend code. Confirm the actual configuration in
> database.tf.

#### Explanation

- **Terraform (.tf):** Defines infrastructure such as AWS
  database tables, storage and networking resources.
- **hash_key:** Defines the DynamoDB table's partition key.
- **ProductID:** The attribute used to identify a product.
- **attribute:** Defines an attribute required by the
  table's key or index configuration.
- **type = "S":** Specifies that the attribute is a string
  (text).

For example:

```javascript
ProductID: "prod-001"
```

The database uses this identifier to locate a particular
product record.

React uses its own key mechanism to distinguish elements
in the website interface.

Although the identifiers may contain the same value,
their responsibilities are different.

---

## 4. Follow the Frontend Promise Chain

Go back to the frontend Products component.

Follow the promise chain from `fetch()` to
`response.json()` and `setProducts()`.

If the local stack is running, compare the API response
in browser DevTools with the props on the
[ProductCard component](DealPakki-FrontEnd/components/ProductListings/ProductCard.tsx).

Use the following documentation to start the local stack:

- [Backend setup](DealPakki-Backend/README.md)
- [Frontend setup](DealPakki-FrontEnd/README.md)

### Step 4.1 – Send the Request

In the frontend Products component:

```javascript
fetch(`${backendEndpoint}/api/v1/products/all/5`)
```

The frontend sends an HTTP GET request to the backend.

The `backendEndpoint` contains the backend server address.

For example, during local development:

```text
http://localhost:4306/api/v1/products/all/5
```

The backend receives this request and retrieves product
information from DynamoDB.

> **Important:** The number 5 represents page five,
> not five products. Each page contains up to 10 products.
> If the database contains fewer than 41 products, this
> request may return an empty list.
>
> To request the first page, use:
>
> `fetch(`${backendEndpoint}/api/v1/products/all/1`)`

### Step 4.2 – Receive and Convert the Response

```javascript
.then((response) => response.json())
```

A promise represents an operation that may take time
to complete.

The `.then()` instruction means:

> When the previous operation finishes successfully,
> perform this next operation.

The `response.json()` function reads the backend response
and converts its JSON content into JavaScript information.

For example, the backend may return:

```json
[
    {
        "_id": "prod-001",
        "title": "iPhone 14 Pro Max",
        "price": 285000,
        "place": "Lahore, Pakistan",
        "s3_url": ["/iphone14.jpeg"]
    }
]
```

The frontend can then access individual product fields,
such as:

```javascript
product.title
product.price
product.place
product._id
```

### Step 4.3 – Store the Received Products

```javascript
.then((data) => {
    if (Array.isArray(data)) {
        setProducts(data);
    } else {
        setProducts([]);
    }
    setLoading(false);
})
```

The converted product information is now available
inside `data`.

#### Array.isArray(data)

```javascript
Array.isArray(data)
```

Checks whether the backend returned a list of products.

If the backend returns a valid list, the frontend
stores the information.

#### setProducts(data)

```javascript
setProducts(data);
```

Saves the received products in the component's state.

State is the component's temporary memory.

Remember this line from the beginning of the
Products component:

```javascript
const [products, setProducts] = useState([]);
```

| Code | Purpose |
|---|---|
| `products` | Stores the current product information. |
| `setProducts` | Updates the stored product information. |
| `useState([])` | Creates state with an initially empty list. |

Initially, the products list is empty:

```javascript
products = [];
```

After the backend response arrives, `setProducts(data)`
updates the product information.

#### Handling Unexpected Responses

```javascript
else {
    setProducts([]);
}
```

If the backend does not return a list, the frontend
uses an empty list instead.

This helps prevent errors when attempting to display
the products.

However, this does not distinguish between an empty
database and an unexpected backend response.

#### Updating the Loading Status

```javascript
setLoading(false);
```

Updates the loading status to indicate that the
product retrieval process has finished.

### Step 4.4 – React Updates the Website

```jsx
{products?.map((product, index) => (
    <React.Fragment key={product._id}>
        <ProductCard
            AdTitle={product.title}
            AdPrice={product.price}
            AdLocation={product.place}
            AdImage={product.s3_url[0]}
            productId={product._id}
        />
    </React.Fragment>
))}
```

React notices that the product state has changed
and automatically updates the website.

The `map()` function goes through the list of products
and creates one ProductCard for each product.

The ProductCard component receives the information
using props.

Props are pieces of information passed from a parent
component to a child component.

#### Mapping Database Information to ProductCard Props

| Database Field | ProductCard Prop | Website Display |
|---|---|---|
| `title` | `AdTitle` | Product title |
| `price` | `AdPrice` | Product price |
| `place` | `AdLocation` | Product location |
| `s3_url[0]` | `AdImage` | First product image |
| `_id` | `productId` | Product details page identifier |

For example:

```jsx
AdTitle={product.title}
```

The right-hand side contains information received
from the backend.

The left-hand side is the prop name used to pass
that information to ProductCard.

In the ProductCard component:

```jsx
const ProductCard = ({
    AdTitle,
    AdPrice,
    AdLocation,
    AdImage,
    productId
}) => {
```

ProductCard receives the information and displays it
using JSX:

```jsx
<p>{AdTitle}</p>
<p>{AdPrice}</p>
<p>{AdLocation}</p>
<img src={AdImage} />
```

The Products component determines what information
to display.

The ProductCard component determines how that
information is presented.

---

## 5. Complete Data Journey

The following steps explain how product information
travels from the frontend to the backend, into the
database and back to the website.

### Step 1 – Frontend Products

```javascript
fetch(`${backendEndpoint}/api/v1/products/all/5`)
```

**Purpose:** Requests product information from the backend.

### Step 2 – Express Server

```javascript
app.use("/api/v1/products", productRoute);
```

**Purpose:** Directs the incoming request to the
product routes file.

### Step 3 – Backend Product Routes

```javascript
router.get("/all/:pagination/", async (req, res) => {
```

**Purpose:** Receives and processes the product request.

### Step 4 – DynamoDB

```javascript
const data = await dynamoClient.scan(scanParams).promise();
```

**Purpose:** Retrieves product records from the database.

### Step 5 – Backend Product Formatting

```javascript
items.sort(...);
items.slice(...);
pagedItems.map(...);
```

**Purpose:** Prepares product information before
returning it to the frontend.

- `sort()` optionally arranges products by price.
- `slice()` selects the requested page.
- `map()` formats the product information.

### Step 6 – Backend Response

```javascript
return res.status(200).json(formatted);
```

**Purpose:** Returns the prepared product information
to the frontend in JSON format.

### Step 7 – Frontend Response Conversion

```javascript
.then((response) => response.json())
```

**Purpose:** Converts the JSON response into
JavaScript information.

### Step 8 – Frontend State

```javascript
setProducts(data);
```

**Purpose:** Stores the received products in
the component's state.

### Step 9 – Frontend Products

```jsx
products.map(...)
```

**Purpose:** Creates individual ProductCard components
and passes product information using props.

### Step 10 – ProductCard

```jsx
{AdTitle}
{AdPrice}
{AdLocation}
```

**Purpose:** Displays the product information
on the website.

---

## 6. Complete Application Data Flow Diagram

```mermaid
flowchart TD
    A["Frontend: Products Component"]
    B["fetch()"]
    C["Express Backend Server"]
    D["Backend Product Routes"]
    E["DynamoDB scan()"]
    F["DynamoDB Products Table"]
    G["Sort, Slice and Format Products"]
    H["res.status(200).json(formatted)"]
    I["Frontend: response.json()"]
    J["setProducts(data)"]
    K["products.map()"]
    L["ProductCard receives props"]
    M["Product displayed on website"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> J
    J --> K
    K --> L
    L --> M
```

---

## 7. Verifying the Data Flow Using Browser DevTools

Browser DevTools allows developers to inspect the
communication between the frontend and backend.

### Instructions

1. Start the backend using the
   [backend setup instructions](DealPakki-Backend/README.md).
2. Start the frontend using the
   [frontend setup instructions](DealPakki-FrontEnd/README.md).
3. Open the DealPakki website in your browser.
4. Press `F12` to open Developer Tools.
5. Select the **Network** tab.
6. Select the **Fetch/XHR** filter.
7. Refresh the website.
8. Locate the product API request containing `/all/5`.
9. Select the request.
10. Open the **Response** or **Preview** tab.
11. Compare the returned information with the
    ProductCard props.

### Example Backend Response

```json
[
    {
        "ProductID": "prod-001",
        "_id": "prod-001",
        "title": "iPhone 14 Pro Max",
        "price": 285000,
        "place": "Lahore, Pakistan",
        "s3_url": ["/iphone14.jpeg"]
    }
]
```

### Compare the Response with ProductCard Props

| API Response Field | ProductCard Prop | Example Value |
|---|---|---|
| `title` | `AdTitle` | iPhone 14 Pro Max |
| `price` | `AdPrice` | 285000 |
| `place` | `AdLocation` | Lahore, Pakistan |
| `_id` | `productId` | prod-001 |
| `s3_url[0]` | `AdImage` | /iphone14.jpeg |

React Developer Tools can also be used to inspect
the actual props received by ProductCard.

### Troubleshooting

If no products appear on the website:

- Check whether the backend server is running.
- Check whether the frontend server is running.
- Check whether the backend can connect to DynamoDB.
- Check whether the products table contains records.
- Check whether the API returns a successful response.
- Check whether `/all/5` returns an empty list.
- Try requesting `/all/1` instead.
- Check whether `setProducts(data)` receives an array.
- Check whether ProductCard receives the expected props.

---

## 8. Key Technical Concepts

| Term | Explanation |
|---|---|
| Partition Key | Identifies a DynamoDB partition and, for a table with only a partition key, uniquely identifies a record. |
| React Key | Helps React identify individual elements in a list. |
| Promise | Represents an operation that may complete later. |
| `.then()` | Runs a function after a promise successfully resolves. |
| `fetch()` | Sends an HTTP request to a server. |
| `response.json()` | Converts a JSON response into JavaScript data. |
| State | Information temporarily managed by a React component. |
| `useState()` | Creates and manages component state. |
| Props | Information passed from a parent component to a child component. |
| `map()` | Transforms each item in a list into another value or component. |
| DevTools | Browser tools used to inspect and debug websites. |
| Terraform | A tool used to define and manage infrastructure through code. |

---

| Guide sections | Frontend reference | Backend reference and practice |
| --- | --- | --- |
| 2–10, 15–17: variables, objects, arrays, branching, spread | [Ad image form](DealPakki-FrontEnd/components/NavBar-Overlays/AdImage.tsx) appends a URL by building a new array and a new object. | [Product router](DealPakki-Backend/routes/products.js) transforms scan results. Write a pure function that normalizes three fixtures with a string, array, and missing `s3_url`. |
| 11–14: events, callbacks, scope | [Category bar](DealPakki-FrontEnd/components/CategoriesBar/CategoryBar.tsx) passes a click callback down and updates state when it runs. | [app.js](DealPakki-Backend/app.js) registers callbacks for Express routes. Compare a browser event handler's argument with `req` and `res`. |
| 18–22: modules, TypeScript, object model | [Product types](DealPakki-FrontEnd/types/index.ts) and [Redux store](DealPakki-FrontEnd/context/auth/store.ts) use imports and TypeScript types. | [DynamoDB client](DealPakki-Backend/database/dynamoClient.js) uses CommonJS and constructs SDK clients. Use a scratch example to explore `this` and prototypes, then identify the methods the router calls on the client. |
| 23–26: promises, errors, JSON | [Product list](DealPakki-FrontEnd/components/ProductListings/index.tsx) chains promises and stores the parsed array. | [Product router](DealPakki-Backend/routes/products.js) uses `async`/`await`, `try`/`catch`, and `res.status().json()`. Compare a successful array with the error object. A frontend practice change is to check `response.ok` before using the payload. |
| Follow-up: middleware, configuration, and authentication | [Ad flow](DealPakki-FrontEnd/components/NavBar-Overlays/AdIndex.tsx) builds a JSON payload for a product write. | [Firebase middleware](DealPakki-Backend/routes/firebaseMiddleware.js) verifies the ID token before protected product handlers run. Trace the request on paper or with a local test account and use environment placeholders in your notes. |

Start with the product-list read, then follow a category request and finally a protected product write. After each trace, close the files and draw the flow from memory. Once you can explain the HTTP status, response shape, and resulting UI state, make a small change on a practice branch.

## Learning map

| Stage | Topics | Outcome |
|---|---|---|
| 1. Foundations | Variables, types, operators, branching, loops, functions | Write basic programs |
| 2. Data | Arrays, objects, iteration, DOM | Model and display information |
| 3. Functional JS | Callbacks, higher-order functions, map/filter, closures | Transform data and handle events |
| 4. Modern syntax | Destructuring, spread, immutability, conditions, modules | Read modern React-oriented JavaScript |
| 5. Object model | `this`, prototypes, classes | Understand how JS objects work |
| 6. Async | Call stack, event loop, promises, fetch, async/await | Work with APIs safely |
| 7. React bridge | Six essential pre-React skills | Build interactive components confidently |

---

# Part I. JavaScript foundations

## 1. What JavaScript does
JavaScript adds behavior to web pages: it responds to clicks, processes input, calls APIs and updates content. HTML describes structure; CSS styles it; JavaScript implements behavior. JavaScript also runs outside browsers, for example in Node.js.

In an HTML page, load a separate script with:

```html
<script src="app.js" defer></script>
```

For ES modules, use `<script type="module" src="app.js"></script>`. The transcript's `app.tjs` is likely a transcription typo; the usual extension is `.js`.

## 2. Variables: `const`, `let`, and naming
A variable binds a name to a value. Prefer `const` unless you need to reassign the variable; use `let` for reassignment.

```js
const productName = "Keyboard";
let stock = 5;
stock = stock - 1;
console.log(productName, stock); // Keyboard 4
```

Names cannot contain spaces and are case-sensitive. `const` prevents reassignment of the binding, **not** mutation of an object stored in it. Avoid `var` in new code because its scoping rules are less predictable.

## 3. Data types and dynamic typing
Common primitive types: `string`, `number`, `boolean`, `undefined`, `null`, `bigint`, `symbol`. Objects (including arrays and functions) are reference values.

```js
let price = 25;       // number
price = "25";        // allowed: dynamically typed
const available = true;
const missing = null;
console.log(typeof price); // "string"
```

**Clarification:** `typeof null` returns `"object"` for historical reasons. JavaScript's dynamic typing is convenient, but unexpected types can cause runtime bugs.

## 4. Operators, coercion and truthiness
- Arithmetic: `+ - * / % **`
- Comparisons: `> < >= <= === !==`
- Logical: `&&` (and), `||` (or), `!` (not)
- Prefer strict equality `===` over coercive `==`.

```js
console.log(5 + 5);       // 10
console.log("5" + "5");   // "55"
console.log(5 === "5");   // false
console.log(Boolean("")); // false
console.log(Boolean("0")); // true
```

**Type coercion** means JavaScript implicitly converts values in some operations. In conditions, `false`, `0`, `""`, `null`, `undefined`, and `NaN` are falsy; empty arrays and objects are truthy.

## 5. Conditional logic
Use `if / else if / else` for decisions; combine tests with logical operators.

```js
const age = 20;
const hasTicket = true;
if (age >= 18 && hasTicket) {
  console.log("Entry allowed");
} else {
  console.log("Entry denied");
}
```

**Clarification:** `age > 18` excludes someone aged exactly 18. Choose `>= 18` if 18-year-olds qualify.

## 6. Loops
Loops repeat operations. A `while` loop runs while a condition stays truthy; a `for` loop combines initialization, condition and update.

```js
let count = 1;
while (count <= 3) {
  console.log(count);
  count++;
}

for (let i = 0; i < 3; i++) {
  console.log(i);
}
```

**Common pitfall:** Forgetting to change the condition can create an infinite loop. If the condition is `count < 10`, a counter starting at 1 logs **1 through 9**, not 10; the transcript's spoken explanation is inconsistent on this point.

## 7. Functions, parameters, arguments, and return
A function groups reusable behavior. A *parameter* is the name in the function definition; an *argument* is the supplied value.

```js
function calculateTotal(price, quantity) {
  return price * quantity;
}
const total = calculateTotal(12, 3); // 36
console.log(total);
```

`return` gives a value back to the caller; `console.log()` only prints. Defining a function does not execute it. An arrow function is a concise alternative:

```js
const calculateVAT = amount => amount * 0.23;
```

## 8. Arrays and indexes
Arrays store ordered values; indexes start at zero.

```js
const technologies = ["HTML", "CSS"];
console.log(technologies[0]); // HTML
technologies.push("React");  // mutates array
technologies.pop();           // removes last item
console.log(technologies.length); // 2
```

`push()` and `pop()` change the original array. In React state updates, prefer creating a new array rather than mutating the old one.

## 9. Objects and properties
Objects group named properties.

```js
const product = { id: 1, name: "Keyboard", price: 40, inStock: true };
console.log(product.name);    // Keyboard
console.log(product["price"]); // 40
```

Arrays are ideal for lists; objects are ideal for records. A product catalogue is commonly an **array of objects**.

## 10. Iterating over arrays
```js
const names = ["Ava", "Ben", "Cara"];
for (const name of names) console.log(name);
names.forEach(name => console.log(name));
```

`forEach()` calls a callback for each item and returns `undefined`; `map()` creates a new array of results. Use `for...of` when you want loop control such as `break`.

## 11. Browser DOM and events
The DOM is the browser's object representation of a page. Plain JavaScript can select elements and update them.

```html
<button id="hello">Say hello</button>
<script>
  const button = document.getElementById("hello");
  button.addEventListener("click", () => {
    button.textContent = "Hello!";
  });
</script>
```

Prefer `addEventListener()` to inline HTML `onclick` attributes. **React connection:** React usually updates the DOM declaratively from state instead of manually setting `textContent`.

---

# Part II. Functional and modern JavaScript

## 12. First-class functions and callbacks
JavaScript functions are values: assign them to variables, pass them to functions, and return them from functions. A **callback** is a function passed to another piece of code to be invoked later or as part of its work.

```js
function greet(name) { console.log(`Hello, ${name}`); }
const action = greet;
action("Shahid");

button.addEventListener("click", () => greet("Shahid"));
```

**Crucial difference:** `onClick={handleClick}` passes a function to React; `onClick={handleClick()}` calls it during rendering.

## 13. Higher-order functions
A higher-order function accepts a function or returns a function. Array methods are everyday examples.

```js
const products = [
  { id: 1, name: "Keyboard", price: 40, favorite: true },
  { id: 2, name: "Monitor", price: 220, favorite: false },
  { id: 3, name: "Mouse", price: 25, favorite: true }
];

const names = products.map(p => p.name);
const affordable = products.filter(p => p.price < 100);
const favorites = products.filter(p => p.favorite);
```

- `map`: transform **every** item, keeping array length.
- `filter`: keep items whose predicate returns a truthy result.
- `forEach`: perform an action per item; not for building a returned array.

A **predicate** is a function that answers a yes/no question, such as `p => p.price < 100`.

## 14. Closures and lexical scope
A closure is a function together with access to variables from the scope where it was created, even after the outer function has returned. It is **not limited** to functions nested inside functions, although that is a common example.

```js
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const next = makeCounter();
console.log(next()); // 1
console.log(next()); // 2
```

Use closures for private state, callbacks and reusable function factories. **React connection:** event handlers and effects capture values from the render in which they were created, which explains some stale-state bugs.

## 15. Destructuring
Destructuring extracts values from objects or arrays.

```js
const user = { name: "Shahid", email: "user@example.com" };
const { name, email } = user;
const [first, second] = ["red", "blue"];
```

**React connection:** `function ProductCard({ name, price })` destructures props; `const [count, setCount] = useState(0)` destructures an array.

## 16. Spread syntax and immutability
Spread (`...`) copies or expands iterable values and object properties. It creates **shallow** copies.

```js
const user = { name: "Ava", address: { city: "Galway" } };
const renamed = { ...user, name: "Cara" };
const moved = { ...user, address: { ...user.address, city: "Dublin" } };
const oldItems = ["a", "b"];
const newItems = [...oldItems, "c"];
```

**Immutability:** Treat existing state as unchanged and create a replacement. Spreading the outer object alone does not clone nested objects. React relies on new references to recognize many state updates.

## 17. Concise conditional expressions
```js
const label = isPlaying ? "Pause" : "Play";   // ternary
const badge = isFavorite && "Favorite";       // short circuit
const cover = album?.cover ?? "default.jpg";  // optional chaining + nullish fallback
```

- `?.` safely accesses a property when the base is `null` or `undefined`.
- `??` uses its fallback **only** for `null` or `undefined`.
- `||` uses its fallback for *any falsy value*, including `0` and `""`.
- In React, `0 && <Badge />` can render `0`; use an explicit Boolean condition if necessary.

## 18. Modules: imports and exports
Modules organize code across files and give each file its own scope.

```js
// math.js
export function add(a, b) { return a + b; }
export default function multiply(a, b) { return a * b; }

// app.js
import multiply, { add } from "./math.js";
console.log(add(2, 3), multiply(2, 3));
```

Named imports use `{}` and must match exported names (unless aliased). A module can have one default export. Browser-native modules use `<script type="module">`; React build tools handle module loading and bundling.

## 19. TypeScript: optional but valuable
TypeScript adds static type checking to JavaScript and is compiled/transformed to JavaScript for execution.

```ts
function calculateTotal(price: number, quantity: number): number {
  return price * quantity;
}
```

It can catch many type mistakes during development, but types do **not** automatically validate untrusted runtime API data. Learn JavaScript first, then adopt TypeScript for larger React projects.

---

# Part III. JavaScript object model

## 20. Methods and `this`
A method is a function stored as an object property. In a regular method call, `this` generally refers to the object used to call it.

```js
const cart = {
  quantity: 2,
  describe() { return `Items: ${this.quantity}`; }
};
console.log(cart.describe());
```

**Clarification:** `this` depends on **how a function is called**, not simply where it was written. In ES modules, top-level `this` is `undefined`, not `window`. Arrow functions do not create their own `this`; they capture it lexically. `bind()` can create a function with a specified `this`.

## 21. Prototypes and inheritance
Objects can delegate property lookup through a prototype chain. If a property is absent on the object, JavaScript looks up the chain.

```js
const animal = { speak() { return "sound"; } };
const dog = Object.create(animal);
console.log(dog.speak()); // inherited
```

DOM objects inherit common methods such as `addEventListener()` through prototype chains. Most ordinary objects have a prototype, though objects with a null prototype are possible.

## 22. Classes
Classes provide convenient syntax for constructors, methods and inheritance; JavaScript still uses prototypes underneath.

```js
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
  label() { return `${this.name}: €${this.price}`; }
}
const item = new Product("Mouse", 25);
```

React's modern function components do not require JavaScript classes, but classes appear in libraries and existing codebases.

---

# Part IV. Asynchronous JavaScript

## 23. Call stack, runtime APIs, queues and event loop
JavaScript executes synchronous code on a call stack. Browser or Node.js runtime facilities handle operations such as timers and network I/O. Once operations are ready, callbacks are scheduled for execution. The event loop coordinates this work when JavaScript can run it.

**Important nuance:** Promise reactions are queued as **microtasks**, typically processed before the next timer task. The event loop is more nuanced than a single FIFO callback queue.

```js
console.log("A");
setTimeout(() => console.log("C"), 0);
Promise.resolve().then(() => console.log("B"));
// A, B, C
```

JavaScript's main execution thread is single-threaded in typical browser contexts, but runtimes can use other threads and workers. Asynchronous I/O does not imply that all code executes simultaneously.

## 24. Promises
A Promise represents an eventual outcome: `pending`, `fulfilled`, or `rejected`.

```js
const result = Promise.resolve(10);
result
  .then(value => console.log(value))
  .catch(error => console.error(error))
  .finally(() => console.log("Finished"));
```

A `.then()` callback runs after fulfillment; `.catch()` handles rejection; `.finally()` runs on either outcome. Promise callbacks are asynchronous even if the promise is already settled.

## 25. `async`, `await`, and error handling
An `async` function always returns a Promise. `await` pauses **that async function's continuation**, not the entire application.

```js
async function loadProducts() {
  try {
    const response = await fetch("/api/products");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const products = await response.json();
    return products;
  } catch (error) {
    console.error("Unable to load products", error);
    throw error;
  }
}
```

**Clarifications:**
- `fetch()` generally rejects on network failure, **not** on HTTP 404/500; check `response.ok`.
- `response.json()` is asynchronous and can reject if the body is invalid JSON.
- `await` works inside async functions and at top level in supported ES modules.
- `try/catch` handles thrown errors and awaited promise rejections.

## 26. JSON and API responses
JSON is a text format for exchanging structured data. `JSON.parse(text)` converts valid JSON text into JavaScript values; `JSON.stringify(value)` serializes supported JavaScript values into JSON text.

```js
const json = '{"id":1,"name":"Keyboard"}';
const product = JSON.parse(json);
console.log(product.name);
```

**Practice:** API results are external inputs. Validate required fields before assuming their structure.

---

# Part V. Six JavaScript skills to master before React

The third video highlights these six areas. They overlap earlier sections intentionally here as a **readiness checklist**, not repeated lessons.

| # | Skill | Why React needs it | Check yourself |
|---|---|---|---|
| 1 | First-class functions and callbacks | Event handlers are passed as functions | Can you explain `onClick={save}` vs `onClick={save()}`? |
| 2 | `map`, `filter`, predicates | Turn arrays into component lists and filtered views | Can you filter favorites then map to cards? |
| 3 | Destructuring, spread, immutability | Read props and update state without mutation | Can you replace one product in an array immutably? |
| 4 | Ternary, `&&`, `?.`, `??` | Render conditional UI and handle missing data | Can you show a fallback cover only if missing? |
| 5 | Promises, `fetch`, `async/await` | Load data from APIs | Can you show loading, success and error states? |
| 6 | ES modules | Organize components and utilities across files | Can you export a function and import it elsewhere? |

## 27. Worked bridge: transform catalogue data into UI
Plain JavaScript first:

```js
const products = [
  { id: 1, name: "Keyboard", price: 40, favorite: true },
  { id: 2, name: "Monitor", price: 220, favorite: false },
  { id: 3, name: "Mouse", price: 25, favorite: true }
];
const favoriteLabels = products
  .filter(product => product.favorite)
  .map(({ id, name }) => ({ id, label: name }));
console.log(favoriteLabels);
```

React version, once you learn JSX:

```jsx
function FavoriteProducts({ products }) {
  return (
    <ul>
      {products.filter(p => p.favorite).map(p => (
        <li key={p.id}>{p.name} — €{p.price}</li>
      ))}
    </ul>
  );
}
```

**Connections:** props are function inputs; destructuring extracts data; `filter` chooses records; `map` creates elements; `key` gives React stable identity. JSX is React syntax, not ordinary JavaScript syntax.

## 28. Worked bridge: immutable updates
```js
const products = [
  { id: 1, name: "Keyboard", favorite: false },
  { id: 2, name: "Mouse", favorite: true }
];
const updated = products.map(p =>
  p.id === 1 ? { ...p, favorite: !p.favorite } : p
);
```

`updated` is a new array; the changed product is a new object; the original product remains unchanged. This is the pattern used with React state setters.

## 29. Worked bridge: asynchronous loading
```js
async function getCatalog() {
  const response = await fetch("/api/products");
  if (!response.ok) throw new Error("Catalog request failed");
  return await response.json();
}
```

A UI should account for three states: **loading**, **success**, and **error**. React can represent them with state, or a framework/data-loading library can manage them. Do not assume data is present before the request completes.

---

# Part VI. Transcript corrections and practical cautions

1. **File extension:** JavaScript files usually end in `.js`, not `.tjs`.
2. **Loop boundaries:** `while (count < 10)` starting at 1 prints 1–9; use `<= 10` to include 10.
3. **`this` at top level:** In an ES module, `this` is `undefined`; it is not universally `window`.
4. **Closures:** They are about retained lexical scope, not merely nested-function syntax.
5. **Async model:** The event loop includes task and microtask scheduling; a zero-delay timer does not necessarily run first.
6. **`fetch` errors:** HTTP error responses need explicit status checking.
7. **Shallow copies:** Object spread does not recursively clone nested objects.
8. **TypeScript:** Type checking is mostly erased before runtime; it does not guarantee API payload validity.
9. **React state:** Mutating arrays or objects in place is generally the wrong update pattern.
10. **Security:** Closures/modules organize access to variables, but browser-side JavaScript is visible to users. Never store secrets in client code.

---

# Part VII. Practice exercises and answers

## Exercise 1: Branching
**Task:** A product is purchasable only if stock is positive and the customer is verified.

```js
const stock = 3;
const verified = true;
const canBuy = stock > 0 && verified;
console.log(canBuy); // true
```

## Exercise 2: Functions and arrays
**Task:** Return names of products cheaper than €50.

```js
function affordableNames(products) {
  return products.filter(p => p.price < 50).map(p => p.name);
}
```

## Exercise 3: Immutable object update
**Task:** Increase one product's quantity without changing the original array.

```js
function incrementQuantity(items, targetId) {
  return items.map(item =>
    item.id === targetId
      ? { ...item, quantity: item.quantity + 1 }
      : item
  );
}
```

## Exercise 4: Closure
**Task:** Build a counter that cannot be directly modified from outside.

```js
function createCounter() {
  let value = 0;
  return { increment: () => ++value, read: () => value };
}
const counter = createCounter();
counter.increment();
console.log(counter.read()); // 1
```

## Exercise 5: Async handling
**Task:** Fetch a product and report an error for unsuccessful HTTP responses.

```js
async function getProduct(id) {
  const response = await fetch(`/api/products/${encodeURIComponent(id)}`);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}
```

## Exercise 6: Predict the output
```js
console.log("one");
Promise.resolve().then(() => console.log("two"));
console.log("three");
```

**Answer:** `one`, `three`, `two`. Synchronous statements execute first; the Promise callback runs as a microtask.

---

# Part VIII. Four-week learning plan

| Week | Focus | Build |
|---|---|---|
| 1 | Variables, types, conditions, loops, functions, arrays, objects | Console-based product catalogue |
| 2 | Callbacks, map/filter, destructuring, spread, DOM, modules | Searchable product list in plain JavaScript |
| 3 | Closures, `this`, prototypes/classes, event loop, promises, async/await, fetch | Catalogue loaded from an API with loading/error handling |
| 4 | React readiness: six skills, JSX, props, state, list keys | Rebuild the catalogue as React components |

**Suggested daily session:** 20 minutes reading, 30 minutes coding, 10 minutes explaining concepts aloud. Adjust to your pace.

## Final self-assessment
You are ready to start React if you can, without copying an example:

- Write a function that receives and returns values.
- Distinguish passing a callback from calling it immediately.
- Use `map` and `filter` on arrays of objects.
- Destructure objects and arrays.
- Update arrays and nested objects without mutating existing values.
- Use `? :`, `&&`, `?.`, and `??` correctly.
- Import/export functions across modules.
- Fetch JSON asynchronously, check HTTP status, and handle errors.
- Explain why a Promise callback runs after synchronous statements.

**Next step:** Build a small searchable product catalogue first in plain JavaScript, then in React. That single project exercises nearly every concept from the three videos.

---

## Sources
- User-provided `JavaScript.txt`, Video 1: JavaScript basics (Coding to Go / Fabian).
- User-provided `JavaScript.txt`, Video 2: *All the JavaScript You Need in 2026* (Coding to Go / Fabian).
- User-provided `JavaScript.txt`, Video 3: *Learn These JavaScript Concepts Before React* (Coding to Go / Fabian).

Examples, corrections, exercises and the learning plan were consolidated and written for this guide.
