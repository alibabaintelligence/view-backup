import { DASHBOARD_COMMENTS_ROUTE, DASHBOARD_ROUTE, HOME_ROUTE } from "./routes"
import { TRoute } from "./routes.types"

export const authRoutes: TRoute[] = [DASHBOARD_ROUTE, DASHBOARD_COMMENTS_ROUTE]
export const noAuthRoutes: TRoute[] = [HOME_ROUTE]
