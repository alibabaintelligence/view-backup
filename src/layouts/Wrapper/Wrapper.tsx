import ToastrWrapper from "@/components/Toastr/Toastr"
import { Fragment, useContext, useEffect, useRef } from "react"
import { WrapperContext } from "./Wrapper.context"
import Bounces from "@/components/Bounces/Bounces"
import { useClient } from "@/hooks/useClient"
import { useWrapper } from "./useWrapper"
import { useBusiness } from "@/hooks/useBusiness"
import { createPortal } from "react-dom"
import ModalChooseBusinesses from "../Dashboard/Modals/ModalChooseBusinesses/ModalChooseBusinesses"

interface Props {
    children: any
}

const Wrapper = ({ children }: Props) => {
    const { getSession } = useClient()
    const { getMyBusinesses } = useBusiness()
    const { checkRoute } = useWrapper()
    const { isLoadingAuth, client } = useContext(WrapperContext)

    const _controller_getSession = useRef<boolean>(false)
    useEffect(() => {
        if (_controller_getSession.current) return
        _controller_getSession.current = true
        getSession()
        // eslint-disable-next-line
    }, [])

    const _controller_getMyBusinesses = useRef<boolean>(false)
    useEffect(() => {
        if (isLoadingAuth) return
        if (client === null) return

        if (_controller_getMyBusinesses.current) return
        _controller_getMyBusinesses.current = true
        getMyBusinesses()
        // eslint-disable-next-line
    }, [isLoadingAuth, client])

    useEffect(checkRoute, [checkRoute, isLoadingAuth, client])

    return (
        <Fragment>
            <ToastrWrapper />
            {!isLoadingAuth && <>{createPortal(<ModalChooseBusinesses />, document.body)}</>}
            {isLoadingAuth && (
                <div className="w-screen h-screen flex justify-center items-center">
                    <Bounces />
                </div>
            )}
            {!isLoadingAuth && children}
        </Fragment>
    )
}

export default Wrapper
