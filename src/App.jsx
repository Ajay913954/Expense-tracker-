import { useEffect, useState } from "react";
import "./App.css";

import AddBalanceModal from "./components/AddBalanceModal.jsx";
import AddExpenseModal from "./components/AddExpenseModal.jsx";
import EditExpenseModal from "./components/EditExpenseModal.jsx";

import PieChartComponent from "./components/PieChartComponent.jsx";
import BarChartComponent from "./components/BarChartComponent.jsx";

import {
  FaUtensils,
  FaFilm,
  FaPlane
} from "react-icons/fa";

import {
  MdDelete,
  MdEdit
} from "react-icons/md";

function App() {

  const [balance, setBalance] =
    useState(5000);

  const [expenses, setExpenses] =
    useState([]);

  const [incomeModal, setIncomeModal] =
    useState(false);

  const [expenseModal, setExpenseModal] =
    useState(false);

  const [editModal, setEditModal] =
    useState(false);

  const [editExpense, setEditExpense] =
    useState(null);

  // Load LocalStorage
  useEffect(() => {

    const savedExpenses =
      JSON.parse(
        localStorage.getItem("expenses")
      ) || [];

    const savedBalance =
      JSON.parse(
        localStorage.getItem("balance")
      ) || 5000;

    setExpenses(savedExpenses);
    setBalance(savedBalance);

  }, []);

  // Save LocalStorage
  useEffect(() => {

    localStorage.setItem(
      "expenses",
      JSON.stringify(expenses)
    );

    localStorage.setItem(
      "balance",
      JSON.stringify(balance)
    );

  }, [expenses, balance]);

  // Total Expense
  const totalExpense =
    expenses.reduce(
      (total, item) =>
        total + Number(item.price),
      0
    );

  // Delete
  const handleDelete = (id) => {

    const deletedExpense =
      expenses.find(
        (item) => item.id === id
      );

    setBalance(
      balance +
      Number(deletedExpense.price)
    );

    const updatedExpenses =
      expenses.filter(
        (item) => item.id !== id
      );

    setExpenses(updatedExpenses);
  };

  // Edit
  const handleEdit = (expense) => {

    setEditExpense(expense);

    setEditModal(true);
  };

  // Category Icon
  const getIcon = (category) => {

    switch (category) {

      case "Food":
        return <FaUtensils />;

      case "Entertainment":
        return <FaFilm />;

      case "Travel":
        return <FaPlane />;

      default:
        return null;
    }
  };

  return (

    <div className="app">

      <h1>Expense Tracker</h1>

      {/* TOP */}
      <div className="top-section">

        {/* Wallet */}
        <div className="card">

          <h2>
            Wallet Balance:
            <span className="green">
              ₹{balance}
            </span>
          </h2>

          <button
            type="button"
            className="income-btn"
            onClick={() =>
              setIncomeModal(true)
            }
          >
            + Add Income
          </button>

        </div>

        {/* Expense */}
        <div className="card">

          <h2>
            Expenses:
            <span className="orange">
              ₹{totalExpense}
            </span>
          </h2>

          <button
            type="button"
            className="expense-btn"
            onClick={() =>
              setExpenseModal(true)
            }
          >
            + Add Expense
          </button>

        </div>

        {/* Pie Chart */}
        <div className="chart-box">

          <PieChartComponent
            expenses={expenses}
          />

        </div>

      </div>

      {/* BOTTOM */}
      <div className="bottom-section">

        {/* Transactions */}
        <div className="transactions">

          <h2>
            Recent Transactions
          </h2>

          {expenses.length === 0 ? (

            <div className="empty">

              No transactions!

            </div>

          ) : (

            expenses.map((item) => (

              <div
                className="transaction-card"
                key={item.id}
              >

                <div className="left">

                  <div className="icon">

                    {getIcon(item.category)}

                  </div>

                  <div>

                    <h3>{item.title}</h3>

                    <p>{item.date}</p>

                  </div>

                </div>

                <div className="right">

                  <h3 className="orange">
                    ₹{item.price}
                  </h3>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      handleDelete(item.id)
                    }
                  >
                    <MdDelete />
                  </button>

                  <button
                    className="edit-btn"
                    onClick={() =>
                      handleEdit(item)
                    }
                  >
                    <MdEdit />
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

        {/* Bar Chart */}
        <div className="top-expenses">

          <h2>Top Expenses</h2>

          <BarChartComponent
            expenses={expenses}
          />

        </div>

      </div>

      {/* MODALS */}

      <AddBalanceModal
        isOpen={incomeModal}
        onClose={() =>
          setIncomeModal(false)
        }
        balance={balance}
        setBalance={setBalance}
      />

      <AddExpenseModal
        isOpen={expenseModal}
        onClose={() =>
          setExpenseModal(false)
        }
        expenses={expenses}
        setExpenses={setExpenses}
        balance={balance}
        setBalance={setBalance}
      />

      <EditExpenseModal
        isOpen={editModal}
        onClose={() =>
          setEditModal(false)
        }
        editExpense={editExpense}
        expenses={expenses}
        setExpenses={setExpenses}
        balance={balance}
        setBalance={setBalance}
      />

    </div>

  );
}

export default App;