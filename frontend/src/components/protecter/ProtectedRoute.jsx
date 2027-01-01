
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
    const [isChecking, setIsChecking] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        let isMounted = true;

        const verifyToken = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                if (isMounted) {
                    setIsAuthenticated(false);
                    setIsChecking(false);
                }
                return;
            }

            try {
                await axios.get(
                    "https://notesapp-backend-5m9g.onrender.com/api/auth/get-me",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                if (isMounted) {
                    setIsAuthenticated(true);
                }
            } catch (error) {
                localStorage.removeItem("token");

                if (isMounted) {
                    setIsAuthenticated(false);
                }
            } finally {
                if (isMounted) {
                    setIsChecking(false);
                }
            }
        };

        verifyToken();

        return () => {
            isMounted = false;
        };
    }, []);

    if (isChecking) {
        return <div>Checking login...</div>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
