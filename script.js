const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const addBtn = document.getElementById("addBtn");
const message = document.getElementById("message");
const totalEl = document.getElementById("total");
const list = document.getElementById("list");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function save() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function render() {
  list.innerHTML = "";

  if (expenses.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No expenses yet. Add your first one!";
    list.appendChild(empty);
  }

  let total = 0;

  expenses.forEach((expense, index) => {
    total += expense.amount;

    const li = document.createElement("li");

    const title = document.createElement("span");
    title.textContent = expense.title;

    const amount = document.createElement("span");
    amount.className = "amount";
    amount.textContent = "₹" + expense.amount;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => deleteExpense(index));

    li.append(title, amount, delBtn);
    list.appendChild(li);
  });

  totalEl.textContent = total;
}

function addExpense() {
  const title = titleInput.value.trim();
  const amount = parseFloat(amountInput.value);

  if (title === "" || isNaN(amount) || amount <= 0) {
    message.textContent = "Enter a title and an amount greater than 0.";
    return;
  }

  message.textContent = "";
  expenses.push({ title, amount });
  save();
  render();

  titleInput.value = "";
  amountInput.value = "";
  titleInput.focus();
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  save();
  render();
}

addBtn.addEventListener("click", addExpense);
amountInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addExpense();
});

render();