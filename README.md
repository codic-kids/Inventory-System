## Simple Inventory (HTML + CSS + JS)

A tiny, colorful inventory app made to teach kids the basics of web development. It shows how HTML builds the page, CSS makes it pretty, and JavaScript makes it do things (add, edit, delete). Data is saved in the browser using localStorage.

### What you can do
- Add a product with name, category, price, and quantity
- Edit a product
- Delete a product
- See the value for each row (price × quantity)
- Everything is saved automatically to your browser (localStorage)

### How to run it
1. Open the folder in your computer.
2. Double–click `index.html` to open it in your browser.
3. Start adding items!

### Project structure
```
invantory system/
├─ index.html   → the page and form/table structure (HTML)
├─ style.css    → the colorful styles (CSS)
└─ script.js    → the app logic (JavaScript)
```

### How it works (kid‑friendly)
- HTML (`index.html`) makes the blocks on the page:
  - A title
  - A small form to type item info
  - A table to show the items

- CSS (`style.css`) paints the blocks:
  - Bright colors and rounded corners
  - Simple layout that works on any screen

- JavaScript (`script.js`) gives the page a brain:
  - Reads what you typed in the form
  - Adds it to a list of items
  - Shows the list in the table
  - Lets you edit or delete items by clicking buttons
  - Saves the list in `localStorage` so it stays when you refresh

### Main JavaScript ideas (super simple)
- Variables for the form and table elements (so JS can find them)
- An `items` array that holds all products
- A function `render()` that draws the table from `items`
- When you submit the form:
  - If adding, push a new item into `items`
  - If editing, replace that one item
  - Save to `localStorage` and call `render()` again
- Click handlers on Edit/Delete buttons to change `items`

### Where data is stored
- The app uses `localStorage` with the key `simple_inventory_items_v1`
- It saves JSON (a text format) so the browser can remember your list
- If you clear your browser data, the list will be erased

### Try these small challenges
- Add a "Clear All" button
- Show the total value for all items
- Add a very simple search box

Have fun and keep it simple! 🎨


