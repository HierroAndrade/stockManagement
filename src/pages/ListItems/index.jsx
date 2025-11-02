import { Link } from "react-router-dom"
import styles from "./style.module.css"
import ConfirmationPopUp from "../../components/ConfirmationPopUp"
import { useStock } from "../../contexts/StockContext"
import { useState } from "react"

export default function ListItems() {
    const { stockArray, removeItem } = useStock()
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [itemToRemove, setItemToDelete] = useState(null)

    const onConfirm = (id) => {
        removeItem(id)
    }

    const onCancel = () => {
        setIsModalOpen(false)
    }

    return (
        <div className={styles.listedBoard}>
            <div className={styles.listedBoardHeadListedItems}>
                <h4>ID</h4>
                <h4>Nome</h4>
                <h4>Em Estoque</h4>
                <h4>Categoria</h4>
                <h4>Ações</h4>
            </div>
            <div className={styles.listedBoardBody}>

                {
                    stockArray.length > 0 ?
                        stockArray.map((item) => {
                            return (
                                <div className={styles.listedBoardBodyLineListedItems} key={item.id}>
                                    <p>{item.id}</p>
                                    <p>{item.name}</p>
                                    <p>{item.qtd} unid.</p>
                                    <p>{item.category}</p>
                                    <div className={styles.actionButtons}>
                                        <Link to={`${item.id}`}>
                                            Ver
                                        </Link>
                                        <Link to={`${item.id}/edit`}>
                                            Atualizar
                                        </Link>
                                        <Link onClick={() => {
                                            setIsModalOpen(true)
                                            setItemToDelete(item)
                                        }}>
                                            Excluir
                                        </Link>
                                    </div>
                                </div>
                            )
                        }) : <h1>Não há itens cadastrados</h1>
                }

            </div>
            <ConfirmationPopUp
                isModalOpen={isModalOpen}
                itemToRemove={itemToRemove}
                onConfirm={onConfirm}
                onCancel={onCancel}
            />
        </div >


    )
}