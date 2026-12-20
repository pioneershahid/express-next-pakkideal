# React Concepts: Video-Aligned Learning Guide

**Source:** The React Concepts video transcript supplied in this conversation. This guide follows the **same order and headings/concept names used in the narration** wherever possible, while paraphrasing the explanations faithfully and adding brief clarifications. It is not a verbatim transcript.

**Running example:** An online shop with product cards, search, favorites, a cart and pop-ups.

## Study React with DealPakki

DealPakki's [frontend](DealPakki-FrontEnd/README.md) is a Next.js App Router application that uses React 18 and TypeScript. Its [backend](DealPakki-Backend/README.md) is a separate Express API running on Node.js. Use this guide for the UI, then use the [JavaScript guide](JavaScript%20Complete%20Learning%20Guide.md#study-javascript-with-dealpakki) to follow the same request through the API.

Start with one screen. Read the relevant sections below, predict what the component will render, then verify your prediction in the browser. Move to the next screen after you can explain what triggers each render.

| Study pass | Where to read | What to try |
| --- | --- | --- |
| 1. Components, JSX, trees, props, fragments, keys (1–10) | [Home page](DealPakki-FrontEnd/app/page.tsx), [product list](DealPakki-FrontEnd/components/ProductListings/index.tsx), [product card](DealPakki-FrontEnd/components/ProductListings/ProductCard.tsx) | Draw the parent-child tree. Follow `product.price` into `AdPrice`, then identify the key on the fragment and explain what happens when the same listings are reordered. |
| 2. State, events, rendering, reconciliation, commit, snapshots, purity (11–20) | [Comments toggle](DealPakki-FrontEnd/components/ProductPage/CommentsToggle.tsx) and [image carousel](DealPakki-FrontEnd/components/ProductPage/AdPreview.tsx) | Predict the selected option before and after a click. Explain which render supplies the handler's state snapshot and which visible DOM changes React commits. Treat reconciliation as React's behavior observable through the UI. |
| 3. Forms, lifted state, refs (21–23, 30) | [Ad flow](DealPakki-FrontEnd/components/NavBar-Overlays/AdIndex.tsx), [ad form](DealPakki-FrontEnd/components/NavBar-Overlays/AdModal.tsx), [image step](DealPakki-FrontEnd/components/NavBar-Overlays/AdImage.tsx) | Trace a title change from the input event to parent state and back to the input. Explain where the form ref points and why a ref change differs from a state update. |
| 4. Effects, dependencies, cleanup (25–29) | [Product detail](DealPakki-FrontEnd/components/ProductPage/index.tsx) and [carousel](DealPakki-FrontEnd/components/ProductPage/AdPreview.tsx) | Change the product ID or image list in a local session and predict when data loading or the timer restarts. Explain what would happen if the interval cleanup were removed. |
| 5. Custom hooks, context, provider, reducer and dispatch (24, 31–35) | [Location context](DealPakki-FrontEnd/context/LocationContext.tsx), [Redux provider](DealPakki-FrontEnd/app/providers.tsx), [auth actions](DealPakki-FrontEnd/context/auth/userActions.ts), [auth reducer](DealPakki-FrontEnd/context/auth/userReducer.ts) | Find the `useLocation` hook and follow the provider value. Then trace an auth action to the Redux reducer. To practice React's `useReducer` specifically, write a scratch version of the ad-step state using a reducer and two actions. |
| 6. Server and Client Components, hydration (46–48) | [Root layout](DealPakki-FrontEnd/app/layout.tsx), [home page](DealPakki-FrontEnd/app/page.tsx), [product list](DealPakki-FrontEnd/components/ProductListings/index.tsx) | Mark the `"use client"` boundary. Use the Network tab to distinguish the page response from the browser's subsequent product request. Explain where the list's effect runs. |

Use sections 36–45 for focused follow-up exercises. For portals and `createPortal`, build a scratch dialog that renders into a separate DOM node. For `React.lazy` and Suspense, lazy-load a scratch component and add a fallback. For memoization, measure a deliberately expensive listing filter before trying `useMemo`. Compare the object named `formData` in the ad flow with browser `FormData` made from a real form. Study the React `use` API, Actions, and React Compiler in a separate sandbox configured for those features.

**Finish with one small change on a practice branch.** Give the listing page distinct loading, empty, and error states. Test a successful response, an empty array, and a failed request using local data or a stub. Explain how each response changes state and which UI branch that state selects.

## 1. Components
**Video explanation:** A component is a reusable part of the interface. A product card, search bar or shopping cart can each be a component. Write a JavaScript function that returns what should appear, and reuse it multiple times. Changing its design updates every instance that uses it.

```jsx
function ProductCard() {
  return <article><h2>Keyboard</h2><p>€40</p></article>;
}
```

**Clarification:** Component names must start with a capital letter when used as JSX components. Reuse does not mean every instance shares its local state.

## 2. Component Tree
**Video explanation:** Components can contain other components, together forming a component tree.

Example: `App → ProductList → ProductCard → FavoriteButton`.

**Clarification:** The React component tree and the browser DOM tree are related but not identical, especially when portals are used.

## 3. JSX
**Video explanation:** JSX is the HTML-like syntax used to describe an interface inside JavaScript. Curly braces let you insert JavaScript values such as a username or calculated price.

```jsx
const price = 40;
const quantity = 2;
const display = <p>Total: €{price * quantity}</p>;
```

**Clarification:** JSX is not HTML. Use `className` instead of `class`, and close tags such as `<img />`. JSX is transformed by build tooling.

## 4. Fragments
**Video explanation:** A component must return one root element. A Fragment groups multiple children without adding an extra element to the page.

```jsx
function ProductInfo() {
  return <><h2>Keyboard</h2><p>€40</p></>;
}
```

**Clarification:** One JSX root can have many children. `<>...</>` is a short Fragment syntax.

## 5. Props
**Video explanation:** Props are inputs passed from a parent component to a child. They can be text, numbers, objects or functions. The component stays the same while its information changes.

```jsx
function ProductCard({ name, price }) {
  return <p>{name}: €{price}</p>;
}
<ProductCard name="Keyboard" price={40} />
```

**Clarification:** Props are read-only to the receiving component. Passing a function prop is a common way to notify the parent about an event.

## 6. Children
**Video explanation:** Instead of passing only data, a component can receive entire pieces of interface through `children`.

```jsx
function Card({ children }) {
  return <div className="card">{children}</div>;
}
<Card><h2>Special offer</h2><p>Save today</p></Card>
```

**Clarification:** `children` is a normal prop with special JSX placement syntax.

## 7. Composition
**Video explanation:** Composition means building bigger interfaces from smaller reusable pieces, such as a styled card that accepts changing content.

**Clarification:** Prefer composition over creating a giant component with every variation hard-coded.

## 8. Conditional Rendering
**Video explanation:** When a product is sold out, the buy button can disappear and a message can replace it. React uses normal JavaScript conditions to decide what is displayed.

```jsx
function Purchase({ inStock }) {
  return inStock ? <button>Buy</button> : <p>Sold out</p>;
}
```

**Clarification:** A condition can also return `null` to display nothing.

## 9. Ternary Operator
**Video explanation:** `condition ? firstResult : secondResult` chooses what to show when a condition is true or false.

```jsx
{isLoggedIn ? <Account /> : <Login />}
```

**Clarification:** For simple show-only-when-true cases, `condition && <Badge />` is common, but avoid numeric `0` accidentally appearing.

## 10. Lists and Keys
**Video explanation:** Real products often come from arrays. Use `map()` to turn each item into a component, and give each element a stable `key` so React can identify it when the list changes.

```jsx
{products.map(product => (
  <ProductCard key={product.id} name={product.name} price={product.price} />
))}
```

**Clarification:** Keys should be stable and unique among siblings. Prefer data IDs rather than array indexes for changing lists. A `key` is not passed to the component as an ordinary prop.

## 11. State
**Video explanation:** State is a component's memory. A favorite button needs to remember whether the product was selected.

**Clarification:** Each component instance normally owns its own local state. Share state by moving it upward or using an appropriate shared store.

## 12. Event Handler
**Video explanation:** An event handler is a function that responds to clicks, typing or other interactions.

```jsx
<button onClick={() => console.log("Clicked")}>Favorite</button>
```

**Clarification:** Pass a function to `onClick`, not the result of immediately calling it.

## 13. useState
**Video explanation:** `useState` provides the current value and a function to update it. When state changes, React renders again so the UI can reflect the new value.

```jsx
import { useState } from "react";
function FavoriteButton() {
  const [favorite, setFavorite] = useState(false);
  return <button onClick={() => setFavorite(previous => !previous)}>
    {favorite ? "♥" : "♡"}
  </button>;
}
```

**Clarification:** Use the updater form `setFavorite(previous => !previous)` when the next state depends on the previous state.

## 14. Rendering
**Video explanation:** When state changes, React calls the component again to calculate what the interface should look like.

**Clarification:** Rendering is calculating UI. It does not automatically mean the entire browser page is rebuilt.

## 15. Declarative UI
**Video explanation:** Describe the result you want, and React handles how to update the browser.

**Clarification:** Prefer deriving visible content from props/state rather than manually changing the DOM in event handlers.

## 16. Virtual DOM
**Video explanation:** The virtual DOM is React's in-memory description of the interface.

**Clarification:** This is a simplified mental model. React's Fiber structures track work and component identity; it does not literally rebuild the entire real DOM on each render.

## 17. Reconciliation
**Video explanation:** Reconciliation is how React figures out what changed between renders.

**Clarification:** Element types, positions and keys influence whether React preserves or resets component state.

## 18. Commit
**Video explanation:** The commit is when the required changes reach the browser DOM.

**Clarification:** React can render without needing any DOM changes. Browser painting happens after relevant DOM updates.

## 19. State Snapshot Behavior
**Video explanation:** If you update state and read it on the next line, you may still see the old value. The current render's state variable has not changed.

```jsx
const next = count + 1;
setCount(next);
console.log(next); // intended next value
```

**Clarification:** State setters schedule updates; they do not mutate the local variable in the running handler. Use functional updates when multiple updates depend on prior state.

## 20. Purity
**Video explanation:** A component should produce the same JSX from the same inputs. Values like `Math.random()` or `Date.now()` directly in rendering can make output change unexpectedly on later renders.

**Clarification:** Render logic should avoid side effects and non-deterministic calculations. Time-dependent values can be initialized in state or synchronized appropriately; server-rendered output must also match during hydration.

## 21. Forms
**Video explanation:** Inputs can react to typing through `onChange`. Store the value in state and use it to filter products for a search feature.

```jsx
function Search({ products }) {
  const [query, setQuery] = useState("");
  const filtered = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
  return <><input value={query} onChange={e => setQuery(e.target.value)} />
    {filtered.map(p => <p key={p.id}>{p.name}</p>)}
  </>;
}
```

**Clarification:** This is a *controlled input* because React state controls its value. Input names become important when using FormData and form actions.

## 22. Lifting State Up
**Video explanation:** When two components need the same value, keep that state in their nearest shared parent and pass it down with props instead of creating separate unsynchronized copies.

**Clarification:** The nearest shared parent is a good default; context or a store may be more suitable for widely shared state.

## 23. Hooks
**Video explanation:** Hooks let function components use React capabilities such as state, effects, refs and context. `useState` is one example.

**Clarification:** Standard hooks generally must be called at the top level of components or custom hooks, not in loops or conditions. The special `use` API has different calling rules.

## 24. Custom Hooks
**Video explanation:** Put repeated stateful logic into a function such as `useCounter`, which uses `useState` and returns the current count and increment function.

```jsx
function useCounter() {
  const [count, setCount] = useState(0);
  return { count, increment: () => setCount(c => c + 1) };
}
```

**Clarification:** Custom hooks reuse *logic*, not automatically the same state. Separate calls have separate state instances.

## 25. Component Lifecycle
**Video explanation:** A component appears, updates while present, and eventually disappears.

### 25.1 Mounting
React adds the component to the interface.

### 25.2 Updating
Props, state or context can lead to another render and potentially a screen update.

### 25.3 Unmounting
React removes the component from the component tree.

**Clarification:** Development Strict Mode may deliberately run extra checks, including effect setup and cleanup, to expose bugs.

## 26. Side Effect
**Video explanation:** Timers, fetching data and external connections interact with systems outside rendering, so they are side effects.

**Clarification:** User-triggered work often belongs in an event handler; `useEffect` is mainly for synchronization with external systems.

## 27. useEffect
**Video explanation:** `useEffect` runs effect setup after React commits. A timer can start when a component appears and stop when it disappears.

```jsx
useEffect(() => {
  const timer = setInterval(() => console.log("tick"), 1000);
  return () => clearInterval(timer);
}, []);
```

**Clarification:** An empty dependency array means no rerun due to changing reactive dependencies, not an absolute guarantee of only one setup in development or across remounts.

## 28. Dependency Array
**Video explanation:** Dependencies determine when an effect runs again. For example, a changed `userId` means data for a different user may need loading.

```jsx
useEffect(() => {
  // synchronize with userId
}, [userId]);
```

**Clarification:** Include all reactive values used by the effect. Omitting dependencies can cause stale values and bugs.

## 29. Cleanup Function
**Video explanation:** Return a cleanup function to clear timers or close connections. React calls it before rerunning the effect with changed dependencies and when unmounting.

**Clarification:** Fetch effects should also handle races or cancellation where appropriate.

## 30. useRef
**Video explanation:** A ref can access an actual DOM element, such as an input to focus. It can also hold a value between renders without causing a re-render.

```jsx
import { useRef } from "react";
function FocusInput() {
  const inputRef = useRef(null);
  return <><input ref={inputRef} />
    <button onClick={() => inputRef.current?.focus()}>Focus</button></>;
}
```

**Clarification:** Use state for values that should update visible UI; use refs for DOM references or mutable non-visual values.

## 31. Prop Drilling
**Video explanation:** Prop drilling is passing data through several intermediate components that do not themselves use it.

**Clarification:** Prop passing is not inherently bad. Context helps when many intermediate layers make it cumbersome.

## 32. Context
**Video explanation:** A provider shares values with descendants, so deeply nested components can access things like theme, user or cart information without receiving props at every level.

## 33. Provider and useContext
**Video explanation:** Put a provider above the components that need a shared value and call `useContext` below it to read the value.

```jsx
import { createContext, useContext } from "react";
const ThemeContext = createContext("light");
function ThemeLabel() {
  const theme = useContext(ThemeContext);
  return <p>Theme: {theme}</p>;
}
function App() {
  return <ThemeContext.Provider value="dark"><ThemeLabel /></ThemeContext.Provider>;
}
```

**Clarification:** Context shares a value; it is not by itself a reducer or global state-management algorithm. A provider can cover only part of the tree.

## 34. useReducer
**Video explanation:** When cart update logic becomes complicated, a reducer organizes it. A reducer receives current state and an action, then returns the updated state.

```jsx
function cartReducer(state, action) {
  switch (action.type) {
    case "added": return [...state, action.product];
    default: return state;
  }
}
const [cart, dispatch] = useReducer(cartReducer, []);
```

**Clarification:** Reducers should be pure and return new state without mutating existing state. The example adds entries; a production cart would usually also handle duplicate IDs and quantities.

## 35. Dispatch
**Video explanation:** `useReducer` returns a `dispatch` function used to send actions such as `{ type: "added", product }`.

**Clarification:** Sharing both `state` and `dispatch` through context can make cart data and actions available to many components.

## 36. Portals
**Video explanation:** A portal renders children into another part of the DOM. A pop-up can escape a clipping product card by rendering under `document.body`, while remaining in the same React component tree.

## 37. createPortal
**Video explanation:** Pass the content and target DOM node to `createPortal`.

```jsx
import { createPortal } from "react-dom";
function Modal() {
  return createPortal(<div role="dialog">Product details</div>, document.body);
}
```

**Clarification:** Context and React-tree event propagation still work. A real modal also needs keyboard focus management, Escape handling and appropriate accessibility behavior.

## 38. Suspense
**Video explanation:** Suspense shows fallback content while a supported part of the interface is loading.

```jsx
<Suspense fallback={<p>Loading...</p>}>
  <ProductDetails />
</Suspense>
```

**Clarification:** A normal `fetch()` inside `useEffect` does not automatically activate Suspense. The component or data source must use a Suspense-compatible mechanism.

## 39. React.lazy
**Video explanation:** Lazy-loaded components can suspend while their JavaScript module is being loaded.

```jsx
const ProductDetails = lazy(() => import("./ProductDetails.jsx"));
```

**Clarification:** Wrap a lazy component in a suitable Suspense boundary. Its module should provide the expected default component export.

## 40. use API
**Video explanation:** `use` can read a promise's result or context during rendering. If a promise is pending, React can show the nearest Suspense fallback until the value is ready.

**Clarification:** Reuse stable/cached promises instead of creating a fresh promise every render. Unlike ordinary hooks, `use` can be called conditionally, but still only within a component or hook.

## 41. Memoization
**Video explanation:** Memoization reuses previous work when inputs have not changed, avoiding unnecessary calculations.

**Clarification:** Memoization is a performance optimization, not a guarantee of correctness. First make code correct, then optimize measurable bottlenecks.

## 42. React Compiler
**Video explanation:** With React Compiler enabled, React can automate many memoization optimizations.

**Clarification:** Compiler availability and configuration depend on the project setup. Do not assume every React application has it enabled.

## 43. useMemo
**Video explanation:** Without compiler optimization, `useMemo` can cache an expensive calculation based on dependencies.

```jsx
const visible = useMemo(
  () => products.filter(p => p.name.includes(query)),
  [products, query]
);
```

**Clarification:** Avoid adding `useMemo` to trivial calculations without a reason.

## 44. Actions
**Video explanation:** React supports functions called actions for handling form submissions. A function passed to a form's `action` prop receives submitted `FormData`.

## 45. FormData
**Video explanation:** Inputs need `name` attributes so the action can read submitted values.

```jsx
function Checkout() {
  function submit(formData) {
    const customer = formData.get("customer");
    console.log(customer);
  }
  return <form action={submit}>
    <input name="customer" />
    <button type="submit">Order</button>
  </form>;
}
```

**Clarification:** Client-side form actions and framework server actions are related but not identical. Always validate submitted data on the server before trusting it.

## 46. Server Components
**Video explanation:** Server Components, commonly used through frameworks such as Next.js App Router, can load and display product data on the server without shipping their component code to the browser.

**Clarification:** Server Components and server-side rendering (SSR) are different concepts. Server Components cannot directly use browser-only interactivity such as `onClick` handlers.

## 47. Client Components
**Video explanation:** Interactive pieces such as a favorite button use Client Components. They may also produce initial HTML on the server, but need browser-side React behavior.

**Clarification:** In Next.js App Router, `"use client"` marks a client boundary. It does not mean the component can never be pre-rendered on the server.

## 48. Hydration
**Video explanation:** Hydration connects React's behavior to HTML that is already displayed from server rendering, so buttons and other controls become interactive.

**Clarification:** The initial browser render should match the server HTML. Avoid rendering different random, time-dependent or browser-only values during the initial pass. Fully client-rendered apps do not hydrate server-generated React HTML.

---

# Quick Revision: Related Concepts

| Related terms | Key distinction |
|---|---|
| Props / State | Props are received inputs; state is remembered by a component or hook. |
| State / Ref | State updates request renders; changing `ref.current` does not. |
| Render / Reconciliation / Commit | Calculate UI / decide differences / apply changes. |
| Children / Composition | `children` supplies nested content; composition builds interfaces from pieces. |
| Context / Reducer | Context distributes values; reducers define state transitions. |
| Custom Hook / Shared State | Custom hooks reuse logic; calls do not automatically share state. |
| useEffect / Event Handler | Effects synchronize with external systems; handlers respond to interactions. |
| Suspense / Effect-based fetch | Suspense requires compatible suspension; a normal effect fetch does not trigger it. |
| Server Components / SSR / Hydration | Server component execution / generating HTML on server / connecting browser behavior. |

# Recommended Learning Sequence

1. **Beginner:** Components → JSX → Fragments → Props → Children → Composition.
2. **Interactive UI:** Conditional rendering → Lists/Keys → Events → State → useState → State snapshots.
3. **React internals:** Rendering → Declarative UI → Virtual DOM → Reconciliation → Commit → Purity.
4. **Real application behavior:** Forms → Lifting state → Hooks → Lifecycle → useEffect → Cleanup → useRef.
5. **Shared/complex state:** Prop drilling → Context → useContext → useReducer → Dispatch.
6. **Advanced UI and performance:** Portals → Suspense → lazy → use → Memoization → Compiler → useMemo.
7. **Framework/server topics:** Actions → FormData → Server Components → Client Components → Hydration.

# Practice Project: Online Shop

Build a small shop incrementally:

1. Create reusable `ProductCard` components with props.
2. Render a product array using `map` and stable keys.
3. Add a controlled search field and conditional sold-out message.
4. Add favorite buttons with `useState` and immutable updates.
5. Lift cart state into a common parent, then try `useReducer` + context.
6. Create a product modal with `createPortal` and accessible focus behavior.
7. Lazy-load product details behind Suspense.
8. If using Next.js App Router, separate server-loaded catalogue data from interactive client controls and examine hydration.

# Source and Editorial Note

- **Primary source:** User-provided React Concepts video transcript in this conversation, beginning “React is the most famous JavaScript library you can learn” and covering components through hydration.
- The headings preserve the video's terminology and progression; explanations are close paraphrases rather than extensive verbatim reproduction.
- Clarifications correct simplifications or add important conditions for practical use.
