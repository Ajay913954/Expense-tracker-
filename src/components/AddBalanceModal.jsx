import { useState } from "react";
import Modal from "react-modal";

Modal.setAppElement("#root");

function AddBalanceModal({
    isOpen,
    onClose,
    balance,
    setBalance
}) {

    const [income, setIncome] =
        useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!income) return;

        setBalance(
            balance + Number(income)
        );

        setIncome("");

        onClose();
    };

    return (

        <Modal
            isOpen={isOpen}
            className="modal"
            overlayClassName="overlay"
        >

            <h2>Add Balance</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="number"
                    placeholder="Income Amount"
                    value={income}
                    onChange={(e) =>
                        setIncome(e.target.value)
                    }
                />

                <button type="submit">
                    Add Balance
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

export default AddBalanceModal;