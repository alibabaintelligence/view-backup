import Button from "@/components/Button/Button"
import styles from "./NoBusiness.module.css"
import { CONTACT_PHONE } from "@/config/contact-us"

const NoBusiness = () => {
    const contactViaWhatsApp = (): void => {
        const url = `https://wa.me/${CONTACT_PHONE}`
        window.open(url, "_blank")
    }

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h2 className="text-[2rem] font-bold">¡Oops!</h2>
                <div>Parece que no estás registrado con ningún comercio en RikoMX...</div>
                <div>
                    Puedes mandarnos un mensaje para llevar a tu comercio al siguiente nivel! 🚀
                </div>
                <div>
                    <Button onClick={contactViaWhatsApp} type="primary">
                        Contáctanos
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default NoBusiness
