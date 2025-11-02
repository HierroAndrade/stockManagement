import { Link, Outlet, useLocation } from "react-router-dom"
import styles from "./style.module.css"
import { useEffect, useState } from "react"

export default function RootLayout() {
    const [navBooleanMap, setNavBooleanMap] = useState({
        start: false,
        items: false
    })
    const location = useLocation()

    useEffect(() => {
        if (location.pathname.includes("/") && !(location.pathname.includes("items"))) {
            setNavBooleanMap(() => {
                return {
                    start: true,
                    items: false
                }
            })
        } else {
            setNavBooleanMap(() => {
                return {
                    start: false,
                    items: true
                }
            })
        }
        console.log(navBooleanMap)
    }, [location.pathname])

    return (
        <div className={styles.rootLayoutStyle}>
            <header>
                <h2>React Stock</h2>
                <nav>
                    <Link to="/" className={navBooleanMap.start ? styles.firstNavStyle : null}>
                        Início
                    </Link>
                    <Link to="/items" className={navBooleanMap.items ? styles.firstNavStyle : null}>
                        Itens
                    </Link>
                </nav>
            </header>
            <section>
                <Outlet />
            </section>
            <footer>
                <h4>Feito com React e React Router!</h4>
            </footer>
        </div>
    )
}