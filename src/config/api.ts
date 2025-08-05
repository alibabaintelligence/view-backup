import { ENVIRONMENT } from "./rules"

export const API_BASE_URL =
    ENVIRONMENT === "dev"
        ? "http://localhost:8000/api"
        : "http://admin-view-2080478908.us-east-1.elb.amazonaws.com/api"
