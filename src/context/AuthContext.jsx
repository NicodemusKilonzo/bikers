import React, { createContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        try {
            const raw = localStorage.getItem('auth_user')
            return raw ? JSON.parse(raw) : null
        } catch (e) {
            return null
        }
    })

    useEffect(() => {
        if (user) localStorage.setItem('auth_user', JSON.stringify(user))
        else localStorage.removeItem('auth_user')
    }, [user])

    const login = (userData) => {
        setUser(userData)
    }

    const logout = () => {
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext
