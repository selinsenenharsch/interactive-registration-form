# Interactive User Registration Form

A client side user registration form built with semantic HTML5, CSS, and vanilla JavaScript. It provides real-time input validation using the Constraint Validation API, custom error feedback in the DOM, and username persistence using `localStorage`.

## Features
- **Real-Time Validation (`input` events):** Validates username length, email format, password complexity and password confirmation match as the user types.
- **Constraint Validation API & Custom Messages:** Uses `validity` checks and `setCustomValidity()` to surface clear, accessible error messages in dedicated `<span>` elements without relying on default browser popups.
- **Submit Handling & Focus Management:** Prevents default form submission on invalid input, displays all applicable field errors, and focuses the first invalid field.
- **`localStorage` Persistence:** Saves a valid registered username to `localStorage` and pre-fills the username input on subsequent page loads.

## Reflection Questions

### 1. How did `event.preventDefault()` help in handling form submission?
Calling `event.preventDefault()` inside the `submit` listener stops the browser from executing its default form submission behavior. That gives JavaScript time to run full validation on every field, display custom error messages, focus the first invalid input, or persist the username and show a confirmation message when everything is valid.

### 2. What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?
HTML5 validation attributes declare baseline rules directly in markup and power the browser's built in Constraint Validation API. JavaScript validation adds custom logic such as comparing two fields, checking granular complexity rules, updating custom `<span>` error nodes, and controlling styling or focus. Using both together gives clean declarative rules in HTML.

### 3. Explain how you used `localStorage` to persist and retrieve the username. What are the limitations of `localStorage` for storing sensitive data?
After a valid form submission, `localStorage.setItem("savedUsername", savedName)` stores the username in the browser, and `localStorage.getItem("savedUsername")` retrieves it on page load to pre fill the username field. However, `localStorage` is synchronous, scoped to the origin with no built in expiration, and accessible to any JavaScript running on the pagemaking it vulnerable to Cross Site Scripting (XSS). It should never be used for passwords, tokens, or sensitive personal or financial data.

### 4. Describe a challenge you faced in implementing the real-time validation and how you solved it.
Keeping inputs from showing invalid and red styling before the user interacts with them, and keeping the Confirm Password check in sync when the user edits the main Password field after typing a confirmation. Managing validation classes through JavaScript helpers and re-running `validateConfirmPassword()` inside `validatePassword()` when the confirmation field already has text kept both fields accurate in real time.

### 5. How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?
Each field has its own `<span class="error-message">` with reserved vertical height (`min-height`) so error text appears cleanly without shifting the layout. Messages explain what is needed and clear immediately once the input becomes valid, while full validation runs on submit and moves focus to the first invalid field.