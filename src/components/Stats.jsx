import { useContext } from "react"
import { TransactionContext } from "../context/TransactionContext"

// This component shows 3 summary cards — Balance, Income, Expenses

function Stats() {

  // useContext pulls the transactions array from our global state
  // we don't need props because TransactionProvider is wrapping everything in App.jsx
  const { transactions } = useContext(TransactionContext)

  // filter() keeps only income transactions, then reduce() adds all amounts together
  // sum starts at 0, and we keep adding each transaction's amount
  const income = transactions
    .filter((t) => t.type === "income")   // keep only income
    .reduce((sum, t) => sum + t.amount, 0) // add them all up

  // same thing but for expenses
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)

  // balance = what's left after subtracting expenses from income
  const balance = income - expense

  // this function formats numbers into Indian Rupee style
  // example: 50000 becomes ₹50,000
  function fmt(n) {
    return "₹" + n.toLocaleString("en-IN")
  }

  return (
    // 3 column grid layout for the 3 cards
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px", marginBottom: "1.5rem" }}>

      {/* Balance Card */}
      <div style={{ background: "#1a1d27", borderRadius: "8px", padding: "1rem" }}>
        <p style={{ fontSize: "11px", color: "#666", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "6px" }}>Balance</p>
        {/* fmt(balance) converts the number to ₹ format */}
        <p style={{ fontSize: "22px", fontWeight: "500", color: "#fff" }}>{fmt(balance)}</p>
      </div>

      {/* Income Card */}
      <div style={{ background: "#1a1d27", borderRadius: "8px", padding: "1rem" }}>
        <p style={{ fontSize: "11px", color: "#666", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "6px" }}>Income</p>
        {/* green color for income */}
        <p style={{ fontSize: "22px", fontWeight: "500", color: "#4ade80" }}>{fmt(income)}</p>
      </div>

      {/* Expense Card */}
      <div style={{ background: "#1a1d27", borderRadius: "8px", padding: "1rem" }}>
        <p style={{ fontSize: "11px", color: "#666", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "6px" }}>Expenses</p>
        {/* red color for expenses */}
        <p style={{ fontSize: "22px", fontWeight: "500", color: "#f87171" }}>{fmt(expense)}</p>
      </div>

    </div>
  )
}

export default Stats