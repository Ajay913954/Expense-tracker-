import { useState } from "react";
import Modal from "react-modal";

Modal.setAppElement("#root");

function AddExpenseModal({
    isOpen,
    onClose,
    expenses,
    setExpenses,
    balance,
    setBalance
}) {

    const [formData, setFormData] =
        useState({
            title: "",
            price: "",
            category: "",
            date: ""
        });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]:
                e.target.value
        });
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        const {
            title,
            price,
            category,
            date
        } = formData;

        if (
            !title ||
            !price ||
            !category ||
            !date
        ) {
            alert("Fill all fields");
            return;
        }

        if (
            Number(price) > balance
        ) {
            alert(
                "Insufficient Balance"
            );
            return;
        }

        const newExpense = {
            id: Date.now(),
            ...formData
        };

        setExpenses([
            ...expenses,
            newExpense
        ]);

        setBalance(
            balance - Number(price)
        );

        setFormData({
            title: "",
            price: "",
            category: "",
            date: ""
        });

        onClose();
    };

    return (

        <Modal
            isOpen={isOpen}
            className="modal"
            overlayClassName="overlay"
        >

            <h2>Add Expenses</h2>

            <form
                className="expense-form"
                onSubmit={handleSubmit}
            >

                <input
                    name="title"
                    placeholder="Title"
                    value={formData.title}
                    onChange={handleChange}
                />

                <input
                    name="price"
                    placeholder="Price"
                    value={formData.price}
                    onChange={handleChange}
                />

                <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                >

                    <option value="">
                        Select category
                    </option>

                    <option value="Food">
                        Food
                    </option>

                    <option value="Entertainment">
                        Entertainment
                    </option>

                    <option value="Travel">
                        Travel
                    </option>

                </select>

                <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                />

                <button type="submit">
                    Add Expense
                </button>

                <button
                    type="button"
                    onClick={onClose}
                >
                    Cancel
                </button>

            </form>

        </Modal>

    );
}

export default AddExpenseModal;