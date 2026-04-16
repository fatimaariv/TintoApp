// App.tsx revisado
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigator from './src/Navigation/AppNavigator';

export default function App() {
  return (
    <AuthProvider> 
      {/* El Provider permite que AppNavigator sepa quién es el usuario */}
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}