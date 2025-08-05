import Button from "@/components/Button/Button"
import { useDashboard } from "./useDashboard"

const Dashboard = () => {
    const { logout, isLoading } = useDashboard()

    return (
        <div>
            <Button type="primary" onClick={logout} isLoading={isLoading}>
                Cerrar sesión
            </Button>
        </div>
    )
}
export default Dashboard
