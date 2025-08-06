import ToastrWrapper from "@/components/Toastr/Toastr"
import { Fragment, useCallback, useContext, useEffect, useRef } from "react"
import { WrapperContext } from "./Wrapper.context"
import Bounces from "@/components/Bounces/Bounces"
import { useRouter } from "next/router"
import { authRoutes, noAuthRoutes } from "@/utils/smart-routes"
import { DASHBOARD_ROUTE, HOME_ROUTE } from "@/utils/routes"
import { useClient } from "@/hooks/useClient"
import { TRoute } from "@/utils/routes.types"

interface Props {
    children: any
}

const Wrapper = ({ children }: Props) => {
    const { getSession } = useClient()
    const _controller_getSession = useRef<boolean>(false)

    useEffect(() => {
        if (_controller_getSession.current) return
        _controller_getSession.current = true
        getSession()
        // eslint-disable-next-line
    }, [])

    const { isLoadingAuth, client } = useContext(WrapperContext)
    const router = useRouter()

    const redirectToHome = useCallback((): void => {
        router.replace(HOME_ROUTE)
    }, [router])
    const redirectToDashboard = useCallback((): void => {
        router.replace(DASHBOARD_ROUTE)
    }, [router])

    const checkRoute = useCallback((): void => {
        if (isLoadingAuth) return
        const pathname = window.location.pathname

        if (client === null && authRoutes.includes(pathname as TRoute)) {
            redirectToHome()
            return
        }
        if (client !== null && noAuthRoutes.includes(pathname as TRoute)) {
            redirectToDashboard()
            return
        }
    }, [isLoadingAuth, client, redirectToHome, redirectToDashboard])

    useEffect(checkRoute, [checkRoute, isLoadingAuth, client])

    return (
        <Fragment>
            <ToastrWrapper />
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
