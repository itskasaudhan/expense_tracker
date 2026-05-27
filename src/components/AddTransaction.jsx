import { useState, useContext } from "react"
import { TransactionContext } from "../context/TransactionContext"

// This component is the form where user adds a new transaction

function AddTransaction() {

  // useContext gives us the addTransaction function from global state
  const { addTransaction } = useContext(TransactionContext)

  // useState manages each form input separately
  // left side is the current value, right side is the function to update it
  const [desc, setDesc] = useState("")           // description input
  const [amount, setAmount] = useState("")       // amount input
  const [type, setType] = useState("income")     // income or expense toggle
  const [category, setCategory] = useState("Salary") // selected category

  // this function runs when user clicks Add Transaction button
  function handleSubmit() {

    // basic validation — don't add if fields are empty
    if (!desc || !amount || amount <= 0) {
      alert("Please fill all fields correctly!")
      return
    }

    // create a new transaction object
    const newTransaction = {
      id: Date.now(),       // unique id using current timestamp
      desc: desc,           // description from input
      amount: parseFloat(amount), // convert string to number
      type: type,           // income or expense
      category: category,   // selected category
      date: new Date().toISOString().split("T")[0] // today's date
    }

    // send it to global state — this function comes from TransactionContext
    addTransaction(newTransaction)

    // clear the form after submitting
    setDesc("")
    setAmount("")
  }

  return (
    // form container card
    <div style={{ background: "#1a1d27", borderRadius: "8px", padding: "1rem", marginBottom: "1rem" }}>

      <p style={{ fontSize: "12px", color: "#666", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "1rem" }}>
        Add Transaction
      </p>

      {/* Income / Expense toggle buttons */}
      <div style={{ display: "flex", gap: "6px", marginBottom: "10px" }}>

        {/* clicking this sets type to income */}
        <button
          onClick={() => { setType("income"); setCategory("Salary") }}
          style={{
            flex: 1, padding: "7px", fontSize: "12px", borderRadius: "8px", cursor: "pointer",
            background: type === "income" ? "#052e16" : "transparent",
            border: type === "income" ? "1px solid #4ade80" : "1px solid #2a2d3a",
            color: type === "income" ? "#4ade80" : "#999"
          }}>
          + Income
        </button>

        {/* clicking this sets type to expense */}
        <button
          onClick={() => { setType("expense"); setCategory("Food") }}
          style={{
            flex: 1, padding: "7px", fontSize: "12px", borderRadius: "8px", cursor: "pointer",
            background: type === "expense" ? "#2d0a0a" : "transparent",
            border: type === "expense" ? "1px solid #f87171" : "1px solid #2a2d3a",
            color: type === "expense" ? "#f87171" : "#999"
          }}>
          - Expense
        </button>

      </div>

      {/* Description input */}
      <div style={{ marginBottom: "10px" }}>
        <label style={{ fontSize: "12px", color: "#999", display: "block", marginBottom: "4px" }}>Description</label>
        {/* value keeps input in sync with state, onChange updates state on every keystroke */}
        <input
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="e.g. Salary, Rent..."
          style={{ width: "100%", padding: "8px 10px", background: "#0f1117", border: "1px solid #2a2d3a", borderRadius: "8px", color: "#e8e8e8", fontSize: "13px" }}
        />
      </div>

      {/* Amount input */}
      <div style={{ marginBottom: "10px" }}>
        <label style={{ fontSize: "12px", color: "#999", display: "block", marginBottom: "4px" }}>Amount (₹)</label>
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          type="number"
          placeholder="0"
          min="0"
          style={{ width: "100%", padding: "8px 10px", background: "#0f1117", border: "1px solid #2a2d3a", borderRadius: "8px", color: "#e8e8e8", fontSize: "13px" }}
        />
      </div>

      {/* Category dropdown — options change based on income or expense type */}
      <div style={{ marginBottom: "10px" }}>
        <label style={{ fontSize: "12px", color: "#999", display: "block", marginBottom: "4px" }}>Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ width: "100%", padding: "8px 10px", background: "#0f1117", border: "1px solid #2a2d3a", borderRadius: "8px", color: "#e8e8e8", fontSize: "13px" }}>

          {/* show different categories based on type */}
          {type === "income" ? (
            <>
              <option value="Salary">Salary</option>
              <option value="Freelance">Freelance</option>
              <option value="Other">Other</option>
            </>
          ) : (
            <>
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
              <option value="Health">Health</option>
              <option value="Other">Other</option>
            </>
          )}

        </select>
      </div>

      {/* Submit button — calls handleSubmit when clicked */}
      <button
        onClick={handleSubmit}
        style={{ width: "100%", padding: "9px", background: "#3b82f6", border: "none", borderRadius: "8px", color: "#fff", fontSize: "13px", fontWeight: "500", cursor: "pointer" }}>
        Add Transaction
      </button>

    </div>
  )
}

export default AddTransaction