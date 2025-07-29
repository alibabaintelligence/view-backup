import Logs from "@/layouts/Logs/Logs";
import styles from "./Frame.module.css";
import Input from "./Input/Input";

function Frame() {
    return (
        <main className={styles.main}>
            <section className={styles.frame}>
                <Input />
            </section>
            <section className={styles.logs}>
                <Logs />
            </section>
        </main>
    )
}

export default Frame;