import { useLocation, useNavigate, useParams } from "react-router-dom"
import styles from "./style.module.css"
import { useEffect, useState } from "react"
import { useStock } from "../../contexts/StockContext"

export default function ItemForm() {
    const navigate = useNavigate()
    const { id } = useParams()
    const { stockArray, updateItem, addItem } = useStock()
    const itemToEdit = stockArray.find((item) => {
        return item.id === id
    })

    const [name, setName] = useState(itemToEdit ? itemToEdit.name : '')
    const [qtd, setQtd] = useState(itemToEdit ? itemToEdit.qtd : 0)
    const [price, setPrice] = useState(itemToEdit ? itemToEdit.price : 0)
    const [category, setCategory] = useState(itemToEdit ? itemToEdit.category : '')
    const [description, setDescription] = useState(itemToEdit ? itemToEdit.description : '')

    useEffect(() => {
        if (!itemToEdit) {
            setName("")
            setQtd(0)
            setPrice(0)
            setCategory("")
            setDescription("")
        }
    }, [itemToEdit])

    function handleSubmit(e) {
        e.preventDefault()

        const itemObj = {
            id: itemToEdit ? id : undefined,
            name,
            qtd: +qtd,
            price: +price,
            category,
            description,
        }

        if (itemToEdit) {
            itemObj.updatedAt = Date.now()
            updateItem(itemObj)
            navigate(`/items/${id}`)
        } else {
            if (!name || !qtd || !price || !category || !description) {
                alert("Algum campo está vazio.")
                return
            }

            addItem(itemObj)
            setName("")
            setQtd(0)
            setPrice(0)
            setCategory("")
            setDescription("")

        }

    }


    return (
        <form className={styles.itemStyle} onSubmit={handleSubmit}>

            {

                itemToEdit ?
                    <h2>
                        Atualizar Item: {itemToEdit.name}
                    </h2>
                    :
                    <h2></h2>

            }


            <div className={styles.firstFormSection}>
                <div className={styles.formMiniSection}>
                    <label htmlFor="itemName">Nome:</label>
                    <input
                        type="text"
                        id="itemName"
                        value={name}
                        onChange={(e) => setName(e.target.value)
                        }
                    />
                </div>
                <div className={styles.formMiniSection}>
                    <label htmlFor="itemQtd">Quantidade:</label>
                    <input
                        type="number"
                        id="itemQtd"
                        min={0}
                        value={qtd}
                        onChange={(e) => setQtd(e.target.value)}
                    />
                </div>
                <div className={styles.formMiniSection}>
                    <label htmlFor="itemPrice">Preço:</label>
                    <input
                        type="number"
                        id="itemPrice"
                        min={0}
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                    />
                </div>
                <div className={styles.formMiniSection}>

                    <label htmlFor="itemCategory">Categoria:</label>
                    <select
                        id="itemCategory"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="" disabled >Selecione uma categoria...</option>
                        <option value="Objeto">Objeto</option>
                        <option value="Alimento">Alimento</option>

                    </select>
                </div>
            </div>

            <div className={styles.secondFormSection}>
                <div className={styles.formMiniSection}>
                    <label htmlFor="itemDescription">Descrição:</label>
                    <textarea
                        id="itemDescription"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    ></textarea>
                </div>
            </div>
            <button>
                {
                    itemToEdit ? "Atualizar" : "Criar"
                }
            </button>
        </form >
    )



}