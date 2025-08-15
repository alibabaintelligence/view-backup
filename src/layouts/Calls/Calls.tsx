import Button from "@/components/Button/Button"
import styles from "./Calls.module.css"
import PhoneVolumeIcon from "@/components/Icons/phone-volume"
import ClientsTable from "./Clients/Clients"

const Calls = () => {
    return (
        <div className={styles.calls}>
            <h1 className="text-[1.8rem] mb-4 text-slate-200 flex gap-2 items-center w-full">
                <span className="flex items-center">
                    <PhoneVolumeIcon width="25" height="25" className="fill-slate-200" />
                </span>
                Llamadas
            </h1>
            <div className={styles.wrapper}>
                <div className={styles.tables}>
                    <div className={styles.nav_btns}>
                        <div className="flex gap-[10px] items-center">
                            <Button
                                size="sm"
                                type="outline"
                                className={`${styles.selected} ${styles.rounded_btn}`}
                            >
                                Clientes
                            </Button>
                        </div>
                    </div>
                    <div className={styles.wrapper_tables}>
                        <ClientsTable />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Calls
