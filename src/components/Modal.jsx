
import { useState } from "react";
import crossIcon from "../assets/cross.svg";
import { createPortal } from "react-dom";
import "./Modal.css";

const Modal = () => {
    const [showModal, setShowModal] = useState(false);
    const handleClick = () => {
        setShowModal(() => true);
    }
    const handleClose = () => {
        setShowModal(() => false);
    }
    const modal = <div className="modal__bg">
        <dialog className="modal__dialog">
            <button className="modal__close" onClick={handleClose}>
                <img src={crossIcon} width={16} height={16} />
            </button>
            <div className="modal__content">
                Modal dialog
            </div>
        </dialog>
    </div>;

    return (
        <>
            <div className="modal">
                <button className="modal__btn" onClick={handleClick}>Open Modal</button>
            </div>
            {showModal && createPortal(modal, document.body)}
        </>
    )
};

export default Modal;