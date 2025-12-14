import {type JSX, useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
import reactLogo from "../../assets/react.svg";
import "../../index.css";
import "../../App.css";
import { useAuthStore } from "../../auth/authStore.ts";
import {useLoadUser} from "../../hooks/useLoadUser.ts";

export const Login = (): JSX.Element => {
    const isAuthenticated = useLoadUser();
    const [count, setCount] = useState(0)
    const login = useAuthStore((s: any) => s.login);
    useAuthStore((s: any) => s.loggedInUser);
    const userPermission = useAuthStore((s: any) => s.loadPermission);
    const redirectTo = useAuthStore((s: any) => s.redirectTo);
    const navigate = useNavigate();

    const openUrl = async () => {
        await window.auth.loadAuthUrl();
    }

    const testReqResp = async () => {
        const payload = {
            name: "test",
            schema: "test",
            serverJwk: "test",
            logo: "test",
            organization: null
        }

        window.api.addNewTenant(payload).then((r) => console.log(r));
    }

    useEffect(() => {
        console.log("login effect isAuthenticated", isAuthenticated);
        if(isAuthenticated) {
            userPermission();
            // Redirect to the attempted page or default dashboard
            navigate(redirectTo || "/dashboard", { replace: true });
            return;
        }
        window.api.onReceive((profile) => {
            const { user } = profile;
            console.log("user loaded", user);

            if(user) {
                login(user);
                userPermission();
                // Redirect to the attempted page or default dashboard
                navigate(redirectTo || "/dashboard", {replace: true});
            }
        });
    }, [isAuthenticated]);

    return (
        <>
            <div>
                <a href="https://react.dev" target="_blank">
                    <img src={reactLogo} className="logo react" alt="React logo" />
                </a>
            </div>
            <h1>Vite + React</h1>
            <div className="card">
                <button onClick={() => setCount((count) => count + 1)}>
                    count is {count}
                </button>
                <p>
                    Edit <code>src/App.tsx</code> and save to test HMR
                </p>
                <button onClick={openUrl}>
                    Login
                </button>
                <button onClick={testReqResp}>
                    Test
                </button>
            </div>
            <p className="read-the-docs">
                Click on the Vite and React logos to learn more
            </p>
        </>
    );
}