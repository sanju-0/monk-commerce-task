# Product Bundle Builder (Frontend Task)

This project implements an offer funnel interface for an e-commerce store owner, allowing them to create and manage a bundle of products with variant-level configuration and discounts.

The implementation closely follows the provided Figma designs and task requirements, with a focus on clean UX, scalability, and maintainable code.

---

## 🚀 Features Implemented

- Add and manage up to 4 bundle products
- Product picker dialog with:
  - Search functionality
  - Product-level and variant-level selection
  - Edit mode with pre-selected values
  - Prevention of duplicate product selection
- Scroll-based pagination in the product picker (10 items per load)
- Drag-and-drop reordering for:
  - Products
  - Variants (via drag handle only)
- Product-level discounts with:
  - Flat (₹) and Percentage (%) options
  - Conditional UI (shown only after user action)
- Variant-level discounts:
  - Inherit product discount by default
  - Allow independent override per variant
- Show / Hide variants functionality
- Clean, responsive UI aligned with the provided designs

---

## 🧠 Thought Process & Approach

### 1. Component-Based Architecture
I followed a component-driven approach by breaking the UI into small, reusable components, such as:

- Product List
- Product Row
- Variant List
- Product Picker Modal
- Discount Input

The product list state is maintained at the page level, making it the single source of truth.
All updates (editing products, reordering, discounts, variants) flow top-down via props, ensuring predictable data flow and avoiding duplicated or conflicting state.

This approach keeps the application logic easy to reason about and simplifies future enhancements.

---

### 2. Product & Variant Data Modeling

Products are represented as structured objects containing:
- Product details
- Selected variants
- Discount configuration
- UI flags (e.g. show/hide variants, discount enabled)

Variants are nested within products and maintain their own discount configuration.

This structure closely mirrors real-world e-commerce systems and allows:
- Easy propagation of product-level discounts to variants
- Independent customization at the variant level
- Clean separation between data and UI logic

---

### 3. Product Picker Design

The product picker is implemented as a modal dialog that fetches and displays products from the store.

Key design decisions:
- A temporary local selection state is used inside the picker so changes are applied only after confirmation.
- When editing an existing product, the picker is pre-filled with previously selected products and variants to ensure a smooth user experience.
- Products already added to the bundle are disabled to prevent duplicates, as per the task requirements.

---

### 4. Pagination (Scroll-Based)

Scroll-based pagination is implemented in the product picker:
- Initially, only 10 products are rendered.
- As the user scrolls to the bottom, the next 10 products are loaded automatically.

This approach was chosen because:
- It matches modern UX patterns
- Prevents unnecessary rendering of large lists
- Keeps the interface responsive without backend complexity

---

### 5. Drag & Drop Reordering

Drag-and-drop functionality is implemented using **Framer Motion’s `Reorder` API**.

Key considerations:
- Reordering is handled at the list level for clarity and simplicity.
- Only a dedicated drag handle (☰ icon) triggers dragging using `useDragControls`.
- Full-row dragging is disabled to prevent accidental reordering when interacting with inputs or buttons.

This ensures a controlled and intuitive reordering experience.

---

### 6. Discount Handling (Product & Variant Level)

Discounts are modeled as structured objects containing a value and a type (Flat or Percentage).

Design choices:
- The UI initially shows only an “Add Discount” button to keep the interface clean.
- Discount inputs appear only after explicit user action.
- Product-level discounts automatically apply to selected variants.
- Variants can override the product discount if needed.
- Variant discount UI is displayed only when the product discount is enabled.

This design balances flexibility with clarity and avoids unnecessary UI clutter.

---

### 7. UX & Edge Case Handling

Special attention was given to edge cases and usability:
- Automatically adding a new empty product row once a product is selected (up to the maximum limit)
- Preventing duplicate product selection
- Conditional rendering of controls based on user actions
- Defensive checks to avoid runtime errors when data is incomplete

---

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.
