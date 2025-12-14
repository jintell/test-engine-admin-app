import type {JSX} from "react";
import {useLocation, Navigate} from "react-router-dom";
import { useAuthStore } from "../auth/authStore";

export const ProtectedRoute = ({ children }: { children: JSX.Element }): JSX.Element => {
    // const user = useAuthStore((s: any) => s.user);
    const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
    const setRedirect = useAuthStore((s: any) => s.setRedirect);
    const location = useLocation();

    if (!isAuthenticated) {
        setRedirect(location.pathname);
        return <Navigate to="/login" replace />;
    }

    return children;
}