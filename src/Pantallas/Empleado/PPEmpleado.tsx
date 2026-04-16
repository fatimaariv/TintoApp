import React, { useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../../context/AuthContext'; // Ajusta la ruta si es necesario

export default function PPEmpleado({ navigation }: any) {
  const { user, logout } = useContext(AuthContext);

  // Función para renderizar cada botón del menú
  const MenuButton = ({ title, icon, screen, color }: any) => (
    <TouchableOpacity 
      style={styles.menuCard} 
      onPress={() => navigation.navigate(screen)}
    >
      <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={30} color={color} />
      </View>
      <Text style={styles.menuText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header con Bienvenida y Logout */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Hola, 👋</Text>
          <Text style={styles.userName}>{user?.nombre || 'Empleado'}</Text>
        </View>
        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Ionicons name="log-out-outline" size={24} color="#FF4444" />
        </TouchableOpacity>
      </View>

      {/* Card de Resumen (Depósito) */}
      <View style={styles.summaryCard}>
        <View>
          <Text style={styles.summaryTitle}>Depósito Pendiente</Text>
          <Text style={styles.summaryAmount}>$600.00</Text>
        </View>
        <Ionicons name="wallet-outline" size={40} color="white" opacity={0.7} />
      </View>

      <Text style={styles.sectionTitle}>Operaciones del Día</Text>

      {/* Cuadrícula de Menú (Grid) */}
      <View style={styles.grid}>
        <MenuButton 
          title="Cortes" 
          icon="cut-outline" 
          screen="AgregarCortes" 
          color="#1A365D" 
        />
        <MenuButton 
          title="Compras" 
          icon="cart-outline" 
          screen="AgregarCompras" 
          color="#2B6CB0" 
        />
        <MenuButton 
          title="Depósitos" 
          icon="cash-outline" 
          screen="AgregarDepositos" 
          color="#38A169" 
        />
        <MenuButton 
          title="Domicilio" 
          icon="bicycle-outline" 
          screen="AgregarDomicilio" 
          color="#D69E2E" 
        />
        <MenuButton 
          title="Facturas" 
          icon="document-text-outline" 
          screen="AgregarFacturas" 
          color="#805AD5" 
        />
        <MenuButton 
          title="Pagos" 
          icon="card-outline" 
          screen="AgregarPagos" 
          color="#E53E3E" 
        />
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F7FAFC', 
    paddingHorizontal: 20 
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginTop: 60, 
    marginBottom: 25 
  },
  welcomeText: { fontSize: 16, color: '#718096' },
  userName: { fontSize: 24, fontWeight: 'bold', color: '#2D3748' },
  logoutBtn: { padding: 10, backgroundColor: '#FFF5F5', borderRadius: 12 },
  
  summaryCard: { 
    backgroundColor: '#1A365D', 
    borderRadius: 20, 
    padding: 25, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  summaryTitle: { color: '#E2E8F0', fontSize: 14 },
  summaryAmount: { color: 'white', fontSize: 32, fontWeight: 'bold', marginTop: 5 },
  
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#2D3748', 
    marginTop: 30, 
    marginBottom: 15 
  },
  
  grid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'space-between' 
  },
  menuCard: { 
    backgroundColor: 'white', 
    width: '48%', 
    aspectRatio: 1, 
    borderRadius: 20, 
    padding: 20, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  iconContainer: { 
    padding: 15, 
    borderRadius: 15, 
    marginBottom: 12 
  },
  menuText: { 
    fontSize: 15, 
    fontWeight: '600', 
    color: '#4A5568' 
  }
});