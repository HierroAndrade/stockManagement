import { Link, useNavigate, useParams } from "react-router-dom"
import styles from "./style.module.css"
import { useStock } from "../../contexts/StockContext"
import ConfirmationPopUp from "../../components/ConfirmationPopUp"
import { useState } from "react"
import { formatDate } from "../../utils/utils"

export default function DetailedItem() {
    const navigate = useNavigate()
    const { stockArray, removeItem } = useStock()
    const [isModalOpen, setIsModalOpen] = useState(false)

    const onConfirm = (id) => {
        removeItem(id)
        navigate("/items")
    }

    const onCancel = () => {
        setIsModalOpen(false)
    }

    const { id } = useParams()

    const item = stockArray.find((item) => {
        return item.id === id
    })

    return (
        <div className={styles.detailedItemStyle}>
            <h2>{item.name}</h2>
            <div className={styles.actionButtons}>
                <Link to={'edit'}>Atualizar</Link>
                <Link onClick={() => {
                    setIsModalOpen(true)
                }}>Excluir</Link>
            </div>
            <div className={styles.highlightedInformations}>
                <div>
                    <p>Categoria: {item.category}</p>
                </div>
                <div>
                    <p>Quantidade em Estoque: {item.qtd}</p>
                </div>
                <div>
                    <p>Preço: R$ {item.price}</p>
                </div>
            </div>
            <p>{item.description}</p>
            <p>Criado em: {formatDate(item.createdAt)}</p>
            <p>Atualizado em: {formatDate(item.updatedAt)}</p>

            <ConfirmationPopUp
                isModalOpen={isModalOpen}
                itemToRemove={item}
                onConfirm={onConfirm}
                onCancel={onCancel}
            />
        </div >
    )
}