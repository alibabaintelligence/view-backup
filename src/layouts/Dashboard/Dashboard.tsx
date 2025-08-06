import styles from "./Dashboard.module.css"
import Aside from "./Aside/Aside"
import Body from "./Body/Body"

const Dashboard = () => {
    return (
        <div className={styles.container}>
            <Aside />
            <Body />
        </div>
    )
}
export default Dashboard
