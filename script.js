// Simple Inventory - Easy JavaScript for Kids
// This file shows how to: read form inputs, show a table, save to localStorage.

// Get elements from the page
const form = document.getElementById('product-form');
const nameInput = document.getElementById('name');
const categoryInput = document.getElementById('category');
const priceInput = document.getElementById('price');
const qtyInput = document.getElementById('qty');
const saveBtn = document.getElementById('saveBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const tbody = document.getElementById('tbody');

// Our data (a list of products)
let items = [];
let isEditing = false;   // Are we editing an item right now?
let editIndex = -1;      // Which item are we editing?

// We use this key to remember items in the browser
const STORAGE_KEY = 'simple_inventory_items_v1';

function toMoney(n) {
  return '$' + (Number(n || 0)).toFixed(2);
}

function load() {
  const text = localStorage.getItem(STORAGE_KEY);
  if (text) {
    try { items = JSON.parse(text); } catch (e) { items = []; }
  }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function clearForm() {
  nameInput.value = '';
  categoryInput.value = '';
  priceInput.value = '';
  qtyInput.value = '';
}

// Draw the table from the items list
function render() {
  tbody.innerHTML = '';

  if (items.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 6;
    td.className = 'empty';
    td.textContent = 'No items. Add one above!';
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  for (let i = 0; i < items.length; i++) {
    const it = items[i];

    const tr = document.createElement('tr');

    const tdName = document.createElement('td');
    tdName.textContent = it.name;

    const tdCategory = document.createElement('td');
    tdCategory.textContent = it.category || '';

    const tdPrice = document.createElement('td');
    tdPrice.textContent = toMoney(it.price);
    tdPrice.className = 'num';

    const tdQty = document.createElement('td');
    tdQty.textContent = it.qty;
    tdQty.className = 'num';

    const tdValue = document.createElement('td');
    tdValue.textContent = toMoney((Number(it.price) || 0) * (Number(it.qty) || 0));
    tdValue.className = 'num';

    const tdActions = document.createElement('td');
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.onclick = function () { startEdit(i); };
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.className = 'danger';
    delBtn.onclick = function () { deleteItem(i); };
    tdActions.appendChild(editBtn);
    tdActions.appendChild(delBtn);

    tr.appendChild(tdName);
    tr.appendChild(tdCategory);
    tr.appendChild(tdPrice);
    tr.appendChild(tdQty);
    tr.appendChild(tdValue);
    tr.appendChild(tdActions);

    tbody.appendChild(tr);
  }
}

function startEdit(index) {
  isEditing = true;
  editIndex = index;
  const it = items[index];
  nameInput.value = it.name;
  categoryInput.value = it.category || '';
  priceInput.value = it.price;
  qtyInput.value = it.qty;
  saveBtn.textContent = 'Update Product';
  cancelEditBtn.hidden = false;
}

function cancelEdit() {
  isEditing = false;
  editIndex = -1;
  saveBtn.textContent = 'Add Product';
  cancelEditBtn.hidden = true;
  clearForm();
}

function deleteItem(index) {
  const ok = confirm('Delete this item?');
  if (!ok) return;
  items.splice(index, 1);
  save();
  render();
  cancelEdit();
}

// When we submit the form, we add or update an item
form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const category = categoryInput.value.trim();
  const price = parseFloat(priceInput.value) || 0;
  const qty = Math.max(0, Math.floor(parseFloat(qtyInput.value) || 0));

  if (!name) {
    alert('Please enter a name.');
    return;
  }

  const data = { name: name, category: category, price: price, qty: qty };

  if (isEditing) {
    items[editIndex] = data;
  } else {
    items.push(data);
  }

  save();
  render();
  cancelEdit();
});

// Cancel editing if user clicks the cancel button
cancelEditBtn.addEventListener('click', cancelEdit);

// Start the app
load();
render();
cancelEdit();
