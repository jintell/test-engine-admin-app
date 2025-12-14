import {useEffect, useState} from "react";
import {useAuthStore} from "../auth/authStore.ts";


export const useLoadUser = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const login = useAuthStore((s: any) => s.loggedInUser);

    useEffect(() => {
        login().then((r: null) => setIsAuthenticated(r !== null));
    }, []);
    console.log("isAuthenticated", isAuthenticated);

    return isAuthenticated;
}