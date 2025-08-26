import styles from "./Switch.module.css"

interface Props {
    value: boolean
    setValue: () => any
    disabled?: boolean
}

const Switch = ({ value, setValue, disabled = false }: Props) => {
    return (
        <button type="button" disabled={disabled} onClick={setValue} className={styles.switch}>
            <div className={`${styles.bar} ${value ? styles.active : ""}`}>
                <div className={`${styles.toggler} ${value ? styles.active : ""}`}></div>
            </div>
        </button>
    )
}

export default Switch
