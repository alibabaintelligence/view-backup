import Logs from "@/layouts/Logs/Logs";
import styles from "./Frame.module.css";
import Input from "./Input/Input";
import Messages from "./Messages/Messages";

function Frame() {
    return (
        <main className={styles.main}>
            <section className={styles.frame}>
                <Messages />
                <Input />
            </section>
            <section className={styles.logs}>
                <Logs />
            </section>
        </main>
    )
}

export default Frame;