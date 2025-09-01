import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { useCallback, useContext } from "react"
import { useRouter } from "next/router"
import { authRoutes, noAuthRoutes, superAdminRoutes } from "@/utils/smart-routes"
import { DASHBOARD_ROUTE, HOME_ROUTE } from "@/utils/routes"
import { TRoute } from "@/utils/routes.types"

interface IUseWrapperRes {
    checkRoute: () => void
}
interface IUseWrapper {
    (): IUseWrapperRes
}

export const useWrapper: IUseWrapper = () => {
    const { isLoadingAuth, client, isSuperAdmin } = useContext(WrapperContext)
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

        // Privileges
        if (!isSuperAdmin() && superAdminRoutes.includes(pathname as TRoute)) {
            redirectToDashboard()
            return
        }
        // eslint-disable-next-line
    }, [isLoadingAuth, client, redirectToHome, redirectToDashboard])

    return {
        checkRoute,
    }
}
