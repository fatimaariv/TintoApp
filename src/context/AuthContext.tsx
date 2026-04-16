// src/context/AuthContext.tsx
import React, { createContext, useState } from 'react';

export const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: any) => {
    const [user, setUser] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);

    const login = (correo: string, contrasena: string) => {
        setIsLoading(true);

       // SIMULACIÓN DE BASE DE DATOS
        setTimeout(() => 
        {
            if (correo === 'admin@tinto.com' && contrasena === '123') {
                setUser({ id: '1', nombre: 'Jefe', rol: 'admin' });
            } 
            else if (correo === 'empleado@tinto.com' && contrasena === '123') {
                setUser({ id: '2', nombre: 'Juan', rol: 'empleado' });
            } 
            else 
            {
                alert('Usuario o contraseña incorrectos (Prueba con admin@tinto.com)');
            }
            setIsLoading(false);
        }, 1000); // Simulamos un retraso de 1 segundo de red
    };

    const logout = () => {
    setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};