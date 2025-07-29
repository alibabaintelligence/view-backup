import styles from "./Input.module.css";
import { ChangeEvent, FormEvent, useContext, useState } from "react";
import { useFrame } from "../useFrame";
import { FrameContext } from "../Frame.context";

function Input() {
    const [msg, setMsg] = useState<string>("");

    const {
        sendAMessage
    } = useFrame();

    const {
        isLoadingSendMessage
    } = useContext(FrameContext);

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        sendAMessage(msg);
        setMsg("");
    }

    return (
        <form onSubmit={onSubmit} className={styles.form}>
            <input
                value={msg}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    setMsg(e.target.value);
                }}
                placeholder="Escribe un mensaje..."
                type="text"
                name="Mensaje"
                id="msg-to-send"
            />
            {isLoadingSendMessage && (
                <div className={styles.loader}>
                    cargando...
                </div>
            )}
        </form>
    )
}

export default Input;