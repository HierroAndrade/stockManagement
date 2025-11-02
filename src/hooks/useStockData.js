import { useEffect } from "react";
import { useState } from "react"
import { generateRandomId } from "../utils/utils";

export default function useStockData() {
    const [stockArray, setStockArray] = useState(() => {
        const jsonedStockArray = localStorage.getItem("stock-array");
        if (jsonedStockArray) {
            const parsedStockArray = JSON.parse(jsonedStockArray)
            return parsedStockArray
        } else {
            return []
        }
    })

    const addItem = (formContent) => {
        const nowDate = Date.now()
        const newItem = {
            ...formContent,
            id: generateRandomId(),
            createdAt: nowDate,
            updatedAt: nowDate
        }

        setStockArray((prevStockArray) => {
            return [...prevStockArray, newItem]
        })

    }

    const removeItem = (id) => {
        setStockArray((prevStockArray) => {
            return prevStockArray.filter((stockItem) => {
                return stockItem.id !== id
            })
        })

    }

    const updateItem = (newItemContent) => {
        setStockArray((prevStockArray) => {
            return prevStockArray.map((stockItem) => {
                if (newItemContent.id === stockItem.id) {
                    return {
                        ...stockItem,
                        ...newItemContent,
                    }
                } else {
                    return stockItem
                }
            })
        })


    }

    const a = () => {
        setStockArray((prevStockArray) => {
            return prevStockArray.filter((stockItem) => {
                return stockItem.name !== "David Goggins"
            })
        })
    }

    useEffect(() => {
        localStorage.setItem("stock-array", JSON.stringify(stockArray))
    }, [stockArray])

    return { stockArray, addItem, removeItem, updateItem, a }
}