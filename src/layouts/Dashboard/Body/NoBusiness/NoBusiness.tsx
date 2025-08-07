import styles from "./NoBusiness.module.css"
import { useContext } from "react"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"

const NoBusiness = () => {
    const { client } = useContext(WrapperContext)

    const getEmail = (): string => {
        if (client === null) return "N/A"
        return client.email
    }

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h2 className="text-[2rem] font-bold">¡Oops!</h2>
                <div>Parece que no estás registrado con ningún comercio en Riko...</div>
                <div>
                    Contacta con tu asesor de Riko para completar tu registro y usar la plataforma!
                    🚀
                </div>
                <div>
                    <div className={styles.mono}>{getEmail()}</div>
                    <div className="!text-slate-400 text-[.8rem] mt-3">
                        * Email de tu cuenta (compártelo con tu asesor para agilizar tu registro)
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NoBusiness
