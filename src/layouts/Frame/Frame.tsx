import Logs from "@/layouts/Logs/Logs";
import styles from "./Frame.module.css";

function Frame() {
    return (
        <main className={styles.main}>
            <section className={styles.frame}>
                
            </section>
            <section className={styles.logs}>
                <Logs />
            </section>
        </main>
    )
}

export default Frame;