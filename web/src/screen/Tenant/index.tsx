import {useEffect} from "react";
import {useAuthStore} from "@/auth/authStore.js";
import {useNavigate} from "react-router-dom";
import Loader from "@/components/Loader/Loader.tsx";


export const Tenant = () => {
    const tenantUser = useAuthStore((s: any) => s.tenantUser);
    const navigate = useNavigate();

    useEffect(() => {
        window.api.loadTenant().then((r) => {
            console.log("Found: ",r);
            tenantUser(r);
        }).catch((e) => {
            console.log("Not Found", e);
            const NOT_FOUND: boolean = e.toString().includes("404");
            if(NOT_FOUND) navigate("/tenant-onboarding");
        });
    }, []);


    return <Loader
        fullscreen={true}
        message={"Loading your Tenant Onboarding component..."}
        size="md" />
}