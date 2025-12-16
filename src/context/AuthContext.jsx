import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Mock auto-login
        setTimeout(() => {
            setUser({
                id: 'u1',
                name: 'Demo User',
                email: 'user@example.com',
                role: 'admin', // or 'user', 'approver'
                avatar: 'U'
            });
            setLoading(false);
        }, 500);
    }, []);

    const login = async (role = 'user') => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setUser({
                id: 'u2',
                name: 'New User',
                email: 'new@example.com',
                role,
                avatar: role.charAt(0).toUpperCase()
            });
            setLoading(false);
        }, 500);
    };

    const logout = () => {
        setUser(null);
    };

    const value = {
        user,
        loading,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
