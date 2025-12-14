import { HashRouter, Routes, Route } from "react-router-dom";
import {Login} from "./screen/Login";
import {ProtectedRoute} from "./routes/ProtectedRoute.tsx";
import {Dashboard} from "./screen/Dashboard";
import {Logout} from "./screen/Logout";

function App() {
  return (
        <HashRouter>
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

                <Route path="*" element={<Login />} />
            </Routes>
        </HashRouter>
  )
}

export default App
