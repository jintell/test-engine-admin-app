import {type JSX, useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {useAuthStore} from "@/auth/authStore";
import Loader from "@/components/Loader/Loader.js";

function checkRole(role: string, user: any) {
    return user?.profile?.settings?.role === role;
}

export const Adjudicator = () : JSX.Element => {
    const user = useAuthStore.getState().user;
    const [isTenantAdmin,] = useState<boolean>(checkRole("TENANT_ADMIN", user));
    const [isAdmin,] = useState<boolean>(checkRole("ADMIN", user));
    const navigate = useNavigate();

    // const handleLogout = () => {
    //     navigate('/logout', {replace: true});
    // };

    useEffect(() => {
        if(isTenantAdmin) navigate('/me', {replace: true});
        if(isAdmin) navigate('/admin/dashboard', {replace: true});
    }, [isTenantAdmin, isAdmin]);

    return <Loader
                fullscreen={true}
                message={"Loading your Sign in component..."}
                size="md" />
}