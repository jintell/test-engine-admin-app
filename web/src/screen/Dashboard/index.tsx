import {useAuthStore} from "@/auth/authStore.js";
import {useNavigate} from "react-router-dom";


export const Dashboard = () => {
    const navigate = useNavigate();

    const logout = () => {
        navigate("/logout", { replace: true });
    }

    const user = useAuthStore((s: any) => s.user);
    return (
        <div>
            <h2>Dashboard</h2>
            <h3>User: {user?.username}</h3>
            <h3>User: {user?.profile?.firstName}</h3>
            <h3>User: {user?.profile?.lastName}</h3>
            <button onClick={logout}>Logout</button>
        </div>
    )
}