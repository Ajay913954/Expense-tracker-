import {
    useEffect,
    useState
} from "react";

import Modal from "react-modal";

Modal.setAppElement("#root");

function EditExpenseModal({
    isOpen,
    onClose,
    editExpense,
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

    useEffect(() => {

        if (editExpense) {

            // eslint-disable-next-line react-hooks/set-state-in-effect
            setFormData(editExpense);

        }

    }, [editExpense]);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]:
                e.target.value
        });
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        const oldExpense =
            expenses.find(
                (item) =>
                    item.id === editExpense.id
            );

        const updatedBalance =
            balance +
            Number(oldExpense.price) -
            Number(formData.price);

        if (updatedBalance < 0) {

            alert(
                "Insufficient Balance"
            );

            return;
        }

        setBalance(updatedBalance);

        const updatedExpenses =
            expenses.map((item) =>

                item.id === editExpense.id
                    ? formData
                    : item
            );

        setExpenses(updatedExpenses);

        onClose();
    };

    return (

        <Modal
            isOpen={isOpen}
            className="modal"
            overlayClassName="overlay"
        >

            <h2>Edit Expense</h2>

            <form
                className="expense-form"
                onSubmit={handleSubmit}
            >

                <input
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                />

                <input
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                />

                <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                >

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
                    Edit Expense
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

export default EditExpenseModal;