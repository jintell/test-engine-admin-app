import { create } from "zustand/react";

export const useAuthStore = create<any>((set) => ({
    user: null,
    redirectTo: null,
    permissions: [],
    isAuthenticated: false,
    tenant: null,

    login: (userData: any) => set({ user: userData, isAuthenticated: userData !== null }),
    logout: () => set({ user: null }),
    loggedInUser: async () => {
        const respData = await window.auth.loadUserAccount();
        //@ts-ignore
        const {user} = respData;
        console.log(user);
        set({ user, isAuthenticated: true });
    },

    loadPermission: async () => {
        const resp = await window.auth.loadUserPermissions();
        set({ permissions: resp?.data?.permissions });
    },
    tenantUser: (tenantData: any) => set({ tenant: tenantData }),

    setRedirect: (path: any) => set({ redirectTo: path }),
    resetAuth: () => set({ user: null, redirectTo: null, permissions: [], isAuthenticated: false })
}));

