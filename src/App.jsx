// App.jsx is the main file — everything comes together here
// we import TransactionProvider to wrap the whole app with global state
import { TransactionProvider } from "./context/TransactionContext"
import Stats from "./components/Stats"
import AddTransaction from "./components/AddTransaction"
import TransactionList from "./components/TransactionList"
import ChartComponent from "./components/Chart"

function App() {
  return (
    <TransactionProvider>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>

        {/* app heading */}
        <h1 style={{ fontSize: "22px", fontWeight: "500", marginBottom: "1.5rem" }}>
          Expense Tracker
        </h1>

        {/* balance, income, expense summary cards */}
        <Stats />

        {/* form and transaction list side by side */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <AddTransaction />
          <TransactionList />
        </div>

        {/* bar chart at the bottom */}
        <ChartComponent />

      </div>
    </TransactionProvider>
  )
}

export default App