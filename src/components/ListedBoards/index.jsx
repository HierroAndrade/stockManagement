import { Link } from "react-router-dom"
import styles from "./style.module.css"

export function RecentItemsListedBoard({ recentItemsFilteredArray }) {
    return (
        <div className={styles.listedBoard}>
            <div className={styles.listedBoardHeadRecentItems}>
                <h4>Itens Recentes</h4>
                <h4>Ações</h4>
            </div>
            <div className={styles.listedBoardBody}>
                {
                    recentItemsFilteredArray.length > 0 ?
                        recentItemsFilteredArray.map((filteredItem) => {
                            return (
                                <div className={styles.listedBoardBodyLineRecentItems} key={filteredItem.id}>
                                    <p>{filteredItem.name}</p>
                                    <div className={styles.seeDetailedItem}>
                                        <Link to={`items/${filteredItem.id}`}>
                                            Ver
                                        </Link>
                                    </div>
                                </div>
                            )
                        })
                        : <h2>Não há itens recentes..</h2>
                }
            </div>
        </div>
    )
}

export function RunningOutItemsListedBoard({ runningOutItemsFilteredArray }) {
    return (
        <div className={styles.listedBoard}>
            <div className={styles.listedBoardHeadRunningOutItems}>
                <h4>Itens Acabando</h4>
                <h4>Qtd.</h4>
                <h4>Ações</h4>
            </div>
            <div className={styles.listedBoardBody}>
                {
                    runningOutItemsFilteredArray.length > 0 ?
                        runningOutItemsFilteredArray.map((filteredItem) => {
                            return (
                                <div className={styles.listedBoardBodyLineRunningOutItems} key={filteredItem.id}>
                                    <p>{filteredItem.name}</p>
                                    <p>{filteredItem.qtd}</p>
                                    <div className={styles.seeDetailedItem}>
                                        <Link to={`items/${filteredItem.id}`}>
                                            Ver
                                        </Link>
                                    </div>
                                </div>
                            )
                        })
                        : <h2>Não há itens acabando..</h2>
                }
            </div>
        </div>
    )
}