import { createContext, useState, useEffect } from "react"

export const TransactionContext = createContext()

const SAMPLE_DATA = [
  { id: 1, desc: "Salary", amount: 50000, type: "income", category: "Salary", date: "2026-05-01" },
  { id: 2, desc: "Rent", amount: 12000, type: "expense", category: "Bills", date: "2026-05-02" },
  { id: 3, desc: "Groceries", amount: 3200, type: "expense", category: "Food", date: "2026-05-05" },
]

export function TransactionProvider({ children }) {

  const [transactions, setTransactions] = useState(() => {
    const stored = localStorage.getItem("transactions")
    return stored ? JSON.parse(stored) : SAMPLE_DATA
  })

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions))
  }, [transactions])

  function addTransaction(tx) {
    setTransactions([tx, ...transactions])
  }

  function deleteTransaction(id) {
    setTransactions(transactions.filter((t) => t.id !== id))
  }

  return (
    <TransactionContext.Provider value={{ transactions, addTransaction, deleteTransaction }}>
      {children}
    </TransactionContext.Provider>
  )
}