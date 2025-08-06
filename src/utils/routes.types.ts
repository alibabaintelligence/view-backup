import { DASHBOARD_CONVERSATIONS_ROUTE, DASHBOARD_ROUTE, HOME_ROUTE } from "./routes"

export type TRoute =
    | typeof HOME_ROUTE
    | typeof DASHBOARD_ROUTE
    | typeof DASHBOARD_CONVERSATIONS_ROUTE
