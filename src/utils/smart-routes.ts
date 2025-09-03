import {
    DASHBOARD_ADMIN_ROUTE,
    DASHBOARD_CONVERSATIONS_ROUTE,
    DASHBOARD_CALLS_ROUTE,
    DASHBOARD_ROUTE,
    HOME_ROUTE,
    DASHBOARD_AGENTS_ROUTE,
} from "./routes"
import { TRoute } from "./routes.types"

export const authRoutes: TRoute[] = [
    DASHBOARD_ROUTE,
    DASHBOARD_AGENTS_ROUTE,
    DASHBOARD_CONVERSATIONS_ROUTE,
    DASHBOARD_ADMIN_ROUTE,
    DASHBOARD_CALLS_ROUTE,
]
export const noAuthRoutes: TRoute[] = [HOME_ROUTE]
export const superAdminRoutes: TRoute[] = [DASHBOARD_ADMIN_ROUTE]
