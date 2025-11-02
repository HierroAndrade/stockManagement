import { Link, Outlet, useLocation } from "react-router-dom"
import styles from "./style.module.css"
import { useEffect, useState } from "react"

export default function ItemsLayout() {
    const [navBooleanMap, setNavBooleanMap] = useState({
        allItems: false,
        newItem: false
    })
    const location = useLocation()

    useEffect(() => {
        if (location.pathname.includes("/") && location.pathname.includes("items") && !(location.pathname.includes("new"))) {
            setNavBooleanMap(() => {
                return {
                    allItems: true,
                    newItem: false
                }
            })
        } else {
            setNavBooleanMap(() => {
                return {
                    allItems: false,
                    newItem: true
                }
            })
        }
        console.log(navBooleanMap)
    }, [location.pathname])


    return (
        <div className={styles.itemsLayoutStyle}>
            <h1>Stock Items</h1>
            <nav>
                <Link to="/items" className={navBooleanMap.allItems ? styles.secondNavStyle : null}>
                    Todos os Itens
                </Link>
                <Link to={"new"} className={navBooleanMap.newItem ? styles.secondNavStyle : null}>
                    Novo Item
                </Link>
            </nav>
            <Outlet />
        </div>

    )
}