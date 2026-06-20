import { useState } from "react";

const initialTransaction = [
  {
    id: 1,
    description: "Monthly Salary",
    amount: 5000,
    type: "income",
    category: "Salary",
    date: "2024-06-01",
  },
  {
    id: 2,
    description: "Rent Payment",
    amount: 1500,
    type: "expense",
    category: "Housing",
    date: "2024-06-02",
  },
  {
    id: 3,
    description: "Grocery Shopping",
    amount: 280,
    type: "expense",
    category: "Food",
    date: "2024-06-03",
  },
  {
    id: 4,
    description: "Freelance Project",
    amount: 1200,
    type: "income",
    category: "Freelance",
    date: "2024-06-05",
  },
  {
    id: 5,
    description: "Netflix & Spotify",
    amount: 25,
    type: "expense",
    category: "Entertainment",
    date: "2024-06-06",
  },
];
const incomeCategories = [
  "Select Category ... ",
  "Salary",
  "Freelance",
  "Investment",
  "Gift",
  "Other",
];
const expenseCategories = [
  "Select Category ... ",
  "Food",
  "Transport",
  "Housing",
  "Entertainment",
  "Health",
  "Shopping",
  "Other",
];

export default function App() {
  const [transactions, setTransactions] = useState(initialTransaction);
  const [transactionValue, setTransactionValue] = useState("all");
  const filteredTransaction =
    transactionValue === "all"
      ? transactions
      : transactions.filter(
          (transaction) => transaction.type === transactionValue,
        );

  function handleAddNewTransaction(newItem) {
    setTransactions((c) => [...c, newItem]);
  }

  const income = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const expense = -transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const balance = income + expense;

  function handleRemoveItem(id) {
    setTransactions((transactions) =>
      transactions.filter((transaction) => transaction.id !== id),
    );
  }

  return (
    <div className="container">
      <Title />
      <SummaryCards income={income} expense={expense} balance={balance} />
      <AddTransaction onAddNewTransaction={handleAddNewTransaction} />
      <TransactionTitle
        transactionValue={transactionValue}
        onTransactionValue={setTransactionValue}
        transactions={transactions}
        filteredTransaction={filteredTransaction}
      />
      <Transactions
        transactions={transactions}
        transactionValue={transactionValue}
        onRemoveItem={handleRemoveItem}
        filteredTransaction={filteredTransaction}
      />
    </div>
  );
}
function Title() {
  return (
    <div className="title">
      <h2>SpendWise</h2>
      <p>Personal finance tracker</p>
    </div>
  );
}
function SummaryCards({ income, expense, balance }) {
  return (
    <div className="summary-card">
      <Card
        color="#818cf8"
        bg={"rgba(129,140,248,0.08)"}
        border={"1px solid rgba(129,140,248,0.2)"}
        value={balance}
      >
        {"Balance"}
      </Card>
      <Card
        color="#34d399"
        bg={"rgba(52,211,153,0.08)"}
        border={" 1px solid rgba(52,211,153,0.2)"}
        value={income}
      >
        {"inecome"}
      </Card>
      <Card
        color="#f87171"
        bg={"rgba(248,113,113,0.08)"}
        border={"1px solid rgba(248,113,113,0.2)"}
        value={expense}
      >
        {"expenses"}
      </Card>
    </div>
  );
}
function Card({ children, color, bg, border, value }) {
  return (
    <div className="card" style={{ backgroundColor: bg, border: border }}>
      <p>{children}</p>
      <h3 style={{ color: color }}>
        {value < 0 ? `-$${Math.abs(value)}` : `+$${Math.abs(value)}`}
      </h3>
    </div>
  );
}
function AddTransaction({ onAddNewTransaction }) {
  const [addTransaction, setAddTransaction] = useState(false);
  const [typeTransaction, setTypetransaction] = useState("expense");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");

  const categories =
    typeTransaction === "expense" ? expenseCategories : incomeCategories;

  function handleAddTransaction() {
    setAddTransaction((c) => !c);
  }

  const isFormValid = description && amount && date && category;

  function handleSaveTansaction(e) {
    e.preventDefault();
    if (!description || !amount || !category || !date) return;

    const newTransaction = {
      id: Date.now(),
      description,
      amount,
      type: typeTransaction,
      category,
      date,
    };
    onAddNewTransaction(newTransaction);

    setDescription("");
    setAmount("");
    setCategory("");
    setDate("Select category");

    setAddTransaction(false);
  }

  return (
    <div className="Add-transaction">
      <button
        className={`Add-transaction-btn ${addTransaction ? "Add-transaction-btn-cancel" : ""}`}
        onClick={handleAddTransaction}
      >
        {addTransaction ? `❌ Cancel` : "➕ Add Transaction"}
      </button>

      {addTransaction ? (
        <form onSubmit={handleSaveTansaction} className="transaction-form">
          <button
            onClick={() => {
              setTypetransaction("expense");
            }}
            className={`transaction-form-btn ${typeTransaction === "expense" ? "transaction-form-btn-expense" : ""}`}
            type="button"
          >
            Expence
          </button>

          <button
            onClick={() => {
              setTypetransaction("income");
            }}
            className={`transaction-form-btn ${typeTransaction === "income" ? "transaction-form-btn-income" : ""}`}
            type="button"
          >
            Income
          </button>

          <input
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
            }}
            type="text"
            placeholder="Description"
          ></input>

          <input
            value={amount}
            onChange={(e) => {
              setAmount(Number(e.target.value));
            }}
            type="number"
            placeholder="Amount ($)"
          ></input>

          <input
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
            }}
            type="date"
          ></input>

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
            }}
          >
            {categories.map((categor) => (
              <option value={categor}>{categor}</option>
            ))}
            R
          </select>

          <button className="save-transaction" disabled={!isFormValid}>
            Save transaction
          </button>
        </form>
      ) : (
        ""
      )}
    </div>
  );
}

function TransactionTitle({
  transactionValue,
  onTransactionValue,
  transactions,
}) {
  const allCount = transactions.length;
  const incomeCount = transactions.filter(
    (transaction) => transaction.type === "income",
  ).length;
  const expenseCount = transactions.filter(
    (transaction) => transaction.type === "expense",
  ).length;

  return (
    <div className="transaction-title">
      <div className="transaction-title-container">
        <div>Transaction</div>
        <div className="transaction-title-buttons">
          <button
            className={`transaction-title-button ${transactionValue === "all" ? "all-button-active" : ""}`}
            onClick={() => {
              onTransactionValue("all");
            }}
          >
            All {transactionValue === "all" ? `(${allCount})` : ""}
          </button>
          <button
            className={`transaction-title-button ${transactionValue === "income" ? "income-button-active" : ""}`}
            onClick={() => {
              onTransactionValue("income");
            }}
          >
            Income {transactionValue === "income" ? `(${incomeCount})` : ""}
          </button>
          <button
            className={`transaction-title-button ${transactionValue === "expense" ? "expense-button-active" : ""}`}
            onClick={() => {
              onTransactionValue("expense");
            }}
          >
            Expense {transactionValue === "expense" ? `(${expenseCount})` : ""}
          </button>
        </div>
      </div>
    </div>
  );
}
function Transactions({
  transactions,
  transactionValue,
  onRemoveItem,
  filteredTransaction,
}) {
  return (
    <>
      {filteredTransaction.length > 0 ? (
        <ul className="transactions">
          {filteredTransaction.map((transaction) => (
            <TransactionItem
              transaction={transaction}
              onRemoveItem={onRemoveItem}
            />
          ))}
        </ul>
      ) : (
        <div className="No-transaction">
          No transactions yet — add one above!
        </div>
      )}
    </>
  );
}
function TransactionItem({ transaction, onRemoveItem }) {
  const date = new Date(transaction.date);
  const day = date.getDate();
  const month = date.toLocaleString("en-US", {
    month: "short",
  });
  return (
    <li>
      <div className="item-transaction">
        <div>
          <h4>{transaction.description}</h4>
          <p>
            {transaction.category} - {`${month} ${day}`}
          </p>
        </div>
        <div className="delete-transaction">
          <h5
            style={
              transaction.type === "income"
                ? { color: "green" }
                : { color: "red" }
            }
          >
            {transaction.type === "income"
              ? `+${transaction.amount}$`
              : `-${transaction.amount}$`}
          </h5>
          <span
            onClick={() => {
              onRemoveItem(transaction.id);
            }}
          >
            &#x1F5D1;
          </span>
        </div>
      </div>
    </li>
  );
}
