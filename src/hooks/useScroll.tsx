import { RefObject, useRef } from "react"

const SENSITIVE = 100

interface IUseScrollRes {
    onScroll: (ref: RefObject<HTMLDivElement | null>, callback: () => any) => void
    unLock: () => void
}
interface IUseScroll {
    (): IUseScrollRes
}

export const useScroll: IUseScroll = () => {
    const controllOverCallback = useRef<boolean>(false)

    const unLock = (): void => {
        controllOverCallback.current = false
    }

    const onScroll = (ref: RefObject<HTMLDivElement | null>, callback: () => any): void => {
        if (ref.current === null) return

        const scrollHeight = ref.current.scrollHeight
        const offsetHeight = ref.current.offsetHeight
        const scrollTop = Math.abs(ref.current.scrollTop)

        const scrollPosition = offsetHeight + scrollTop

        if (scrollPosition + SENSITIVE >= scrollHeight) {
            if (controllOverCallback.current) return
            controllOverCallback.current = true

            callback()
        }
    }

    return {
        onScroll,
        unLock,
    }
}
