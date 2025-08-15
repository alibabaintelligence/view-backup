import { useContext, useEffect, useRef } from "react"
import styles from "./CallView.module.css"
import PhoneVolumeIcon from "@/components/Icons/phone-volume"
import ChevronLeftIcon from "@/components/Icons/chevron-left"
import { CallsContext } from "../Calls.context"
import Frame from "./Frame/Frame"
import { useCallView } from "./useCallView"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import Order from "./Order/Order"

const CallView = () => {
    const { setSelectedCallUid, setSelectedCompleteCall, setIsLoadingGetCompleteCall } =
        useContext(CallsContext)

    const { currentBusiness } = useContext(WrapperContext)

    const clearAndReturn = (): void => {
        setIsLoadingGetCompleteCall(true)
        setSelectedCompleteCall(null)
        setSelectedCallUid(null)
    }

    const { getABusinessCall } = useCallView()

    const controller_getABusinessCall = useRef<boolean>(false)

    useEffect(() => {
        if (controller_getABusinessCall.current) return
        controller_getABusinessCall.current = true

        getABusinessCall()

        // eslint-disable-next-line
    }, [])

    const controller_businessReturn = useRef<string | null>(null)

    useEffect(() => {
        if (currentBusiness === null) return

        if (controller_businessReturn.current === null) {
            controller_businessReturn.current = currentBusiness.uid
            return
        }

        if (
            controller_businessReturn.current !== null &&
            controller_businessReturn.current === currentBusiness.uid
        )
            return

        clearAndReturn()

        // eslint-disable-next-line
    }, [currentBusiness])

    return (
        <div className={styles.wrapper}>
            <div className={styles.wrapper_left}>
                <div className={styles.wrapper_left_top}>
                    <h1 className="text-[1.8rem] mb-4 text-slate-200 flex gap-2 items-center w-full">
                        <span className="flex items-center">
                            <PhoneVolumeIcon width="25" height="25" className="fill-slate-200" />
                        </span>
                        Llamadas
                    </h1>
                    <div className="w-full flex justify-start items-center pb-6">
                        <button
                            onClick={clearAndReturn}
                            className="w-fit flex gap-2 items-center rounded-md px-2 hover:bg-base-200-active transition-colors"
                        >
                            <div>
                                <ChevronLeftIcon
                                    width="12.5"
                                    height="12.5"
                                    className="fill-slate-200"
                                />
                            </div>
                            <div className="text-slate-200 text-[.8rem]">regresar</div>
                        </button>
                    </div>
                </div>
                <div className={styles.wrapper_left_bottom}>
                    <Order />
                </div>
            </div>
            <div className={styles.wrapper_right}>
                <Frame />
            </div>
        </div>
    )
}
export default CallView
