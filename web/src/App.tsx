import { HashRouter, Routes, Route } from "react-router-dom";
import {Login} from "./screen/Login";
import {ProtectedRoute} from "./routes/ProtectedRoute.tsx";
import {Dashboard} from "./screen/Dashboard";
import {Logout} from "./screen/Logout";
import {Tenant} from "./screen/Tenant";
import {Adjudicator} from "./screen/Adjudicator";
import {TooltipProvider} from "@/components/ui/tooltip";
import {Toaster} from "@/components/ui/toaster";
import {Onboard} from "@/screen/Tenant/Onboard";
import './index.css';

function App() {
  return (
        <HashRouter>
            <TooltipProvider>
                <Toaster />
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/logout" element={<Logout />} />

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/decide-route"
                        element={
                            <ProtectedRoute>
                                <Adjudicator />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/me"
                        element={
                            <ProtectedRoute>
                                <Tenant />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/tenant-onboarding"
                        element={
                            <ProtectedRoute>
                                <Onboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route path="*" element={<Login />} />
                </Routes>
            </TooltipProvider>
        </HashRouter>
  )
}

export default App
