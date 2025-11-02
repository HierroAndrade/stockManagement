import styles from "./style.module.css"

export default function ConfirmationPopUp({ isModalOpen, itemToRemove, onConfirm, onCancel }) {

    if (!isModalOpen) return null

    return (
        <div className={styles.confirmationPopUpStyle}>
            <div className={styles.confirmationPopUpContent}>
                <div className={styles.closePopUp}>
                    <img src="/assets/close.png"
                        onClick={onCancel}
                    />
                </div>
                <div className={styles.popUpMessage}>
                    Tem certeza que deseja excluir o item {itemToRemove.name} ?
                </div>
                <div className={styles.popUpButtons}>
                    <button onClick={() => {
                        onConfirm(itemToRemove.id)
                        onCancel()
                    }}>
                        Sim
                    </button>
                    <button onClick={onCancel}>
                        Não
                    </button>
                </div>
            </div>
        </div>
    )
}