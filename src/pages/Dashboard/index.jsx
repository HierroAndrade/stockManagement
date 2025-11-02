import { useEffect, useMemo } from "react";
import { useStock } from "../../contexts/StockContext"
import styles from "./style.module.css"
import NumericBoard from "../../components/NumericBoard";
import { RecentItemsListedBoard, RunningOutItemsListedBoard } from "../../components/ListedBoards";

export default function Dashboard() {

    const { stockArray, a } = useStock();
    const DAYS = 2;
    const MISSING = 10

    const statistics = useMemo(() => {

        const diversity = stockArray.length

        const totalInventory = stockArray.reduce((acc, item) => {
            return acc + item.qtd
        }, 0)


        const recentItemsFilteredArray = stockArray.filter((item) => {
            return (item.createdAt >= (Date.now() - DAYS * 24 * 60 * 60 * 1000))
        })


        const runningOutItemsFilteredArray = stockArray.filter((item) => {
            return (item.qtd < MISSING)
        })

        const numericRecentItems = recentItemsFilteredArray.length
        const numericRunningOutItems = runningOutItemsFilteredArray.length

        return {
            numericData: {
                diversity,
                totalInventory,
                recentItems: numericRecentItems,
                runningOutItems: numericRunningOutItems
            },
            listedData: {
                recentItems: recentItemsFilteredArray,
                runningOutItems: runningOutItemsFilteredArray
            }
        }
    }, [stockArray])

    return (
        <div className={styles.dashboardStyle}>
            <h1>Dashboard</h1>
            <div className={styles.numericInformation}>
                <NumericBoard title={"Diversidade de Itens"} value={statistics.numericData.diversity} />
                <NumericBoard title={"Inventário Total"} value={statistics.numericData.totalInventory} />
                <NumericBoard title={"Itens Recentes"} value={statistics.numericData.recentItems} />
                <NumericBoard title={"Itens Acabando"} value={statistics.numericData.runningOutItems} />
            </div>
            <div className={styles.listedInformation}>
                <RecentItemsListedBoard recentItemsFilteredArray={statistics.listedData.recentItems} />
                <RunningOutItemsListedBoard runningOutItemsFilteredArray={statistics.listedData.runningOutItems} />
            </div>
        </div>
    )

}