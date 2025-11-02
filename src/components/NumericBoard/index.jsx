import styles from "./style.module.css"

export default function NumericBoard({ title, value }) {
    return (
        <div className={styles.numericBoard}>
            <h3>{title}</h3>
            <p>{
                value > 0 ?
                    value
                    : "0"
            }</p>
        </div>
    )
}