import {useAuthStore} from "../../auth/authStore.ts";
import {type JSX, useEffect} from "react";


export const Logout = () : JSX.Element => {
    const logoutUser = useAuthStore((s: any) => s.logout);

    const openUrl = async () => {
        await window.auth.loadAuthUrl();
    }

    useEffect(() => {
        (async () => {
            // useAuthStore.getState().resetAuth();  // IMPORTANT!
            logoutUser();
            useAuthStore.getState().resetAuth();
            await window.auth.logOut();
        })();
    }, []);

    return (
      <div>
          <h1>You have been logged out</h1>
          <button onClick={openUrl}>
              Login</button>
      </div>
    );
}