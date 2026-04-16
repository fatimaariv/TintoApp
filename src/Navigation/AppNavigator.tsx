import React, { useContext } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthContext } from '../context/AuthContext';

//Importacion de inicio de sesion
import InicioSesion from '../Pantallas/InicioSesion';

// Importación de pantallas de adminisstrador
import AgregarEmpleados from '../Pantallas/Administrador/AgregarEmpleados';
import FacturasPendientes from '../Pantallas/Administrador/FacturasPendientes';
import PagosPendientes from '../Pantallas/Administrador/PagosPendientes';
import PPAdmi from '../Pantallas/Administrador/PPAdmi';
import VisualizarCompras from '../Pantallas/Administrador/VisualizarCompras';
import VisualizarCortes from '../Pantallas/Administrador/VisualizarCortes';
import VisualizarDepositos from '../Pantallas/Administrador/VisualizarDepositos';
import VisualizarDomicilio from '../Pantallas/Administrador/VisualizarDomicilio';

// Importación de pantallas de empleado
import AgregarCompras from '../Pantallas/Empleado/AgregarCompras';
import AgregarCortes from '../Pantallas/Empleado/AgregarCortes';
import AgregarDepositos from '../Pantallas/Empleado/AgregarDepositos';
import AgregarDomicilio from '../Pantallas/Empleado/AgregarDomicilio';
import AgregarFacturas from '../Pantallas/Empleado/AgregarFacturas';
import AgregarPagos from '../Pantallas/Empleado/AgregarPagos';
import PPEmpleado from '../Pantallas/Empleado/PPEmpleado';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { user, isLoading } = useContext(AuthContext);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#1A365D" />
      </View>
    );
  }

  return (
    <Stack.Navigator id="root" screenOptions={{ headerTintColor: '#1A365D' }}>
      {!user ? (
        <Stack.Screen 
          name="InicioSesion" 
          component={InicioSesion} 
          options={{ headerShown: false }} 
        />
      ) : user.rol === 'admin' ? (
        // --- FLUJO ADMINISTRADOR ---
        <>
          <Stack.Screen name="AdminHome" component={PPAdmi} options={{ title: 'Panel Admin' }} />
          <Stack.Screen name="VisualizarCompras" component={VisualizarCompras} />
          <Stack.Screen name="VisualizarCortes" component={VisualizarCortes} />
          <Stack.Screen name="VisualizarDepositos" component={VisualizarDepositos} />
          <Stack.Screen name="VisualizarDomicilio" component={VisualizarDomicilio} />
          <Stack.Screen name="FacturasPendientes" component={FacturasPendientes} />
          <Stack.Screen name="PagosPendientes" component={PagosPendientes} />
          <Stack.Screen name="AgregarEmpleados" component={AgregarEmpleados} />
        </>
      ) : (
        // --- FLUJO EMPLEADO ---
        <>
          <Stack.Screen name="EmpleadoHome" component={PPEmpleado} options={{ title: 'TintoApp Inicio' }} />
          <Stack.Screen name="AgregarCompras" component={AgregarCompras} />
          <Stack.Screen name="AgregarCortes" component={AgregarCortes} />
          <Stack.Screen name="AgregarDepositos" component={AgregarDepositos} />
          <Stack.Screen name="AgregarDomicilio" component={AgregarDomicilio} />
          <Stack.Screen name="AgregarFacturas" component={AgregarFacturas} />
          <Stack.Screen name="AgregarPagos" component={AgregarPagos} />
        </>
      )}
    </Stack.Navigator>
  );
}