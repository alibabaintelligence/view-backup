import Button from "@/components/Button/Button"
import Switch from "@/components/Switch/Switch"
import RotateRightIcon from "@/components/Icons/rotate-right"
import EyeIcon from "@/components/Icons/eye"
import styles from "./Tools.module.css"
import { useState } from "react"

const PlaceHolderSelectedCustomer = () => {
    return (
        <div className="flex gap-2 h-full">
            <div className="w-[30px] h-[30px] rounded-full bg-base-200-active"></div>
            <div className="flex flex-col justify-between">
                <div className="h-[10px] w-[80px] bg-base-200-active rounded-[6px]"></div>
                <div className="h-[10px] w-[50px] bg-base-200-active rounded-[6px]"></div>
            </div>
        </div>
    )
}

const Tools = () => {
    const areToolsDisabled = true
    const [isDevMode, setIsDevMode] = useState<boolean>(false)

    return (
        <div className={styles.tools}>
            <div>{areToolsDisabled && <PlaceHolderSelectedCustomer />}</div>
            <div className="flex gap-[40px] items-center">
                <div className="flex gap-2 items-center">
                    <div className="text-[.8rem] flex gap-2 items-center">
                        <EyeIcon width="17px" height="17px" className={styles.eye_icon} />
                        desarrollador
                    </div>
                    <Switch
                        value={isDevMode}
                        setValue={() => {
                            setIsDevMode((prev) => !prev)
                        }}
                        disabled={areToolsDisabled}
                    />
                </div>
                <Button
                    type="outline"
                    size="sm"
                    className={styles.refresh_btn}
                    disabled={areToolsDisabled}
                >
                    <span className="flex items-center">
                        <RotateRightIcon
                            width="13"
                            height="13"
                            className="fill-slate-200 transition-colors"
                        />
                    </span>
                    <span>Actualizar</span>
                </Button>
            </div>
        </div>
    )
}

export default Tools
