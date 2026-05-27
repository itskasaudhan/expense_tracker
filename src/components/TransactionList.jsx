import { useState, useContext } from "react"
import { TransactionContext } from "../context/TransactionContext"

// This component shows all transactions in a list
// it also has filter buttons to filter by category or type

function TransactionList() {

  // getting transactions array and deleteTransaction function from global state
  const { transactions, deleteTransaction } = useContext(TransactionContext)

  // activeFilter stores which filter button is currently selected
  // default is "All" meaning show everything
  const [activeFilter, setActiveFilter] = useState("All")

  // color dot for each category — makes list visually easier to read
  const categoryColors = {
    Food: "#f97316",
    Transport: "#a78bfa",
    Shopping: "#38bdf8",
    Bills: "#fbbf24",
    Health: "#34d399",
    Salary: "#4ade80",
    Freelance: "#4ade80",
    Other: "#94a3b8",
  }

  // all filter button options
  const filters = ["All", "Income", "Expense", "Food", "Transport", "Shopping", "Bills"]

  // filter the transactions array based on activeFilter
  const filtered = transactions.filter((t) => {
    if (activeFilter === "All") return true                    // show everything
    if (activeFilter === "Income") return t.type === "income"  // only income
    if (activeFilter === "Expense") return t.type === "expense"// only expense
    return t.category === activeFilter                         // match category name
  })

  return (
    // list container card
    <div style={{ background: "#1a1d27", borderRadius: "8px", padding: "1rem", marginBottom: "1rem" }}>

      <p style={{ fontSize: "12px", color: "#666", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "1rem" }}>
        Transactions
      </p>

      {/* filter buttons row */}
      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "1rem" }}>

        {/* loop through filters array and create a button for each */}
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            style={{
              padding: "4px 10px",
              fontSize: "11px",
              borderRadius: "99px",
              cursor: "pointer",
              // active filter button looks highlighted, others look muted
              background: activeFilter === filter ? "#1e293b" : "transparent",
              border: activeFilter === filter ? "1px solid #3b82f6" : "1px solid #2a2d3a",
              color: activeFilter === filter ? "#93c5fd" : "#999",
            }}>
            {filter}
          </button>
        ))}

      </div>

      {/* show message if no transactions match the filter */}
      {filtered.length === 0 && (
        <p style={{ fontSize: "13px", color: "#444", textAlign: "center", padding: "2rem 0" }}>
          No transactions found
        </p>
      )}

      {/* loop through filtered transactions and show each one */}
      {filtered.map((t) => (
        <div
          key={t.id}
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #1e2030" }}>

          {/* left side — color dot, name, category and date */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>

            {/* colored dot based on category */}
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: categoryColors[t.category] || "#94a3b8", flexShrink: 0 }} />

            <div>
              {/* transaction description */}
              <p style={{ fontSize: "13px", color: "#e8e8e8" }}>{t.desc}</p>
              {/* category and date below the name */}
              <p style={{ fontSize: "11px", color: "#555", marginTop: "2px" }}>{t.category} · {t.date}</p>
            </div>

          </div>

          {/* right side — amount and delete button */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>

            {/* green for income, red for expense */}
            <span style={{ fontSize: "13px", fontWeight: "500", color: t.type === "income" ? "#4ade80" : "#f87171" }}>
              {t.type === "income" ? "+" : "-"}₹{t.amount.toLocaleString("en-IN")}
            </span>

            {/* delete button — calls deleteTransaction with the transaction id */}
            <button
              onClick={() => deleteTransaction(t.id)}
              style={{ background: "transparent", border: "none", color: "#444", cursor: "pointer", fontSize: "16px" }}>
              ×
            </button>

          </div>

        </div>
      ))}

    </div>
  )
}

export default TransactionList