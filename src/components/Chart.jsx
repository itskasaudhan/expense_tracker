import { useContext, useEffect, useRef } from "react"
import { TransactionContext } from "../context/TransactionContext"

// importing EVERYTHING chart.js needs for a bar chart
import {
  Chart,
  BarController,  // controls the bar chart type
  BarElement,     // draws the actual bars
  CategoryScale,  // x axis scale
  LinearScale,    // y axis scale
  Tooltip,        // hover tooltips
  Legend          // chart legend
} from "chart.js"

// register all of them — this is the fix for "bar is not a registered controller"
Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend)

function ChartComponent() {

  const { transactions } = useContext(TransactionContext)

  // ref to the canvas element
  const chartRef = useRef(null)

  // ref to store the chart instance
  const chartInstance = useRef(null)

  const categories = ["Food", "Transport", "Shopping", "Bills", "Health", "Other"]

  useEffect(() => {

   // get all unique categories from actual transactions
// so only categories that have data show up on chart
const categories = [...new Set(transactions.map((t) => t.category))]

// calculate income per category
const incomeData = categories.map((cat) =>
  transactions
    .filter((t) => t.type === "income" && t.category === cat)
    .reduce((sum, t) => sum + t.amount, 0)
)

// calculate expense per category
const expenseData = categories.map((cat) =>
  transactions
    .filter((t) => t.type === "expense" && t.category === cat)
    .reduce((sum, t) => sum + t.amount, 0)
)

    // IMPORTANT — always destroy the old chart before creating a new one
    // this fixes the "canvas already in use" error
    if (chartInstance.current) {
      chartInstance.current.destroy()
      chartInstance.current = null
    }

    // make sure the canvas element exists before drawing
    if (!chartRef.current) return

    const ctx = chartRef.current.getContext("2d")

    // create a fresh chart
    chartInstance.current = new Chart(ctx, {
      type: "bar",

      data: {
        labels: categories,
        datasets: [
          {
            label: "Income",
            data: incomeData,
            backgroundColor: "#4ade8066",
            borderColor: "#4ade80",
            borderWidth: 1,
          },
          {
            label: "Expenses",
            data: expenseData,
            backgroundColor: "#f8717166",
            borderColor: "#f87171",
            borderWidth: 1,
          },
        ],
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
        },
        scales: {
          x: {
            ticks: { color: "#555", font: { size: 11 } },
            grid: { color: "#1e2030" },
          },
          y: {
            ticks: {
              color: "#555",
              font: { size: 11 },
              callback: (v) => "₹" + Math.round(v / 1000) + "k",
            },
            grid: { color: "#1e2030" },
          },
        },
      },
    })

    // cleanup — destroy chart when component unmounts
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy()
        chartInstance.current = null
      }
    }

  }, [transactions])

  return (
    <div style={{ background: "#1a1d27", borderRadius: "8px", padding: "1rem", marginTop: "1rem" }}>

      <p style={{ fontSize: "12px", color: "#666", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "1rem" }}>
        Income vs Expenses
      </p>

      {/* custom legend */}
      <div style={{ display: "flex", gap: "16px", marginBottom: "10px" }}>
        <span style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "12px", color: "#999" }}>
          <span style={{ width: "10px", height: "10px", borderRadius: "2px", background: "#4ade80", display: "inline-block" }}></span>
          Income
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "12px", color: "#999" }}>
          <span style={{ width: "10px", height: "10px", borderRadius: "2px", background: "#f87171", display: "inline-block" }}></span>
          Expenses
        </span>
      </div>

      <div style={{ position: "relative", width: "100%", height: "200px" }}>
        <canvas ref={chartRef} />
      </div>

    </div>
  )
}

export default ChartComponent