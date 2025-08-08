import { Dispatch, SetStateAction, useEffect, useState } from "react"
import styles from "./PopUp.module.css"
import XMarkIcon from "@/components/Icons/xmark"

interface Props {
    isOpen: boolean
    setIsOpen: Dispatch<SetStateAction<boolean>>
    children: any
    clear?: () => any
}

const PopUp = ({ isOpen, setIsOpen, children, clear = () => {} }: Props) => {
    const [isOpenLocalInstance, setIsOpenLocalInstance] = useState<boolean>(false)

    const delayClosing = (): void => {
        const t1 = setTimeout(() => {
            clearTimeout(t1)
            setIsOpenLocalInstance(false)
        }, 150)
        const t2 = setTimeout(() => {
            clearTimeout(t2)
            clear()
        }, 400)
    }

    const updateInstance = (): void => {
        if (!isOpen) {
            delayClosing()
            return
        }
        setIsOpenLocalInstance(true)
    }

    // eslint-disable-next-line
    useEffect(updateInstance, [isOpen])

    const isOpenForCard = (): boolean => {
        if (!isOpen) {
            return false
        }

        return isOpen && isOpenLocalInstance
    }

    return (
        <div className={`${styles.back} ${isOpenLocalInstance && styles.open}`}>
            <div className={`${styles.card} ${isOpenForCard() && styles.card_open}`}>
                <button
                    onClick={() => {
                        setIsOpen(false)
                    }}
                    className={styles.card_cross}
                >
                    <XMarkIcon />
                </button>
                {children}
            </div>
        </div>
    )
}
export default PopUp
