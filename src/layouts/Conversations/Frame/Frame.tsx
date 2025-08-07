import Container from "./Container/Container"
import styles from "./Frame.module.css"
import Tools from "./Tools/Tools"

const Frame = () => {
    return (
        <div className={styles.frame}>
            <Tools />
            <Container />
        </div>
    )
}

export default Frame
