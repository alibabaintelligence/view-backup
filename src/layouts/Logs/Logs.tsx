import { Fragment, useContext } from "react";
import styles from "./Logs.module.css";
import { WrapperContext } from "../Wrapper/Wrapper.context";
import { ILog } from "@/shared/interfaces/logs.interfaces";
import Log from "./Log/Log";

function Logs() {

    const {
        logs
    } = useContext(WrapperContext)

    return (
        <div className={styles.wrapper}>
            {logs.length === 0 && (
                <div className={styles.info}>
                    Aún no hay logs
                </div>
            )}
            <div className={styles.sub_wrapper}>
                {logs.map((value: ILog, index: number) => {
                    return (
                        <Fragment key={index}>
                            <Log log={value} />
                        </Fragment>
                    )
                })}
            </div>
        </div>
    )
}

export default Logs;