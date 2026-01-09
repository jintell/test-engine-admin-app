import {type JSX, useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/auth/authStore";
import {useLoadUser} from "@/hooks/useLoadUser";

export const Login = (): JSX.Element => {
    let isAuthenticated = useLoadUser();
    const [count, setCount] = useState(0)
    const login = useAuthStore((s: any) => s.login);
    useAuthStore((s: any) => s.loggedInUser);
    const userPermission = useAuthStore((s: any) => s.loadPermission);
    const redirectTo = useAuthStore((s: any) => s.redirectTo);
    const navigate = useNavigate();

    const openUrl = async () => {
        await window.auth.loadAuthUrl();
    }

    useEffect(() => {
        if(isAuthenticated) {
            userPermission();
            // Redirect to the attempted page or default dashboard
            navigate(redirectTo || "/decide-route", { replace: true });
            isAuthenticated = false;
            return;
        }
        window.api.onReceive((profile) => {
            const { user } = profile;

            if(user) {
                login(user);
                userPermission();
                // Redirect to the attempted page or default dashboard
                navigate(redirectTo || "/decide-route", {replace: true});
            }
        });
    }, [isAuthenticated]);

    return (
        <div className="w-full justify-center py-12 sm:px-6 lg:px-8">
            <h1 className="w-full text-center text-xl">Vite + React</h1>
            <div className=" w-full flex justify-center gap-4 mt-4">
                <button onClick={() => setCount((count) => count + 1)}>
                    count is {count}
                </button>
                <button
                    className="bg-primary text-white px-4 py-2 rounded-md cursor-pointer"
                    onClick={openUrl}>
                    Login
                </button>
            </div>
        </div>
    );
}