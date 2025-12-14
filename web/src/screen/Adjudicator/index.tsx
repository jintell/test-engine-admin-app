import {type JSX, useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {useAuthStore} from "../../auth/authStore.ts";

function checkRole(role: string) {
    return useAuthStore.getState().user?.profile?.settings?.roles.includes(role);
}

export const Adjudicator = () : JSX.Element => {
    // const [isStandard,] = useState<boolean>(checkRole("standard"));
    const [isTenantAdmin,] = useState<boolean>(checkRole("TENANT_ADMIN"));
    const [isSAdmin,] = useState<boolean>(checkRole("ADMIN"));
    const navigate = useNavigate();

    // const handleLogout = () => {
    //     navigate('/logout', {replace: true});
    // };

    useEffect(() => {
        if(isTenantAdmin) navigate('/me', {replace: true});
        if(isSAdmin) navigate('/admin/dashboard', {replace: true});
    }, []);

    return (
        <></>
    );
}