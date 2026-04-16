import React, { useState } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  KeyboardAvoidingView, 
  Platform,
  Alert 
} from "react-native";
import { Ionicons } from '@expo/vector-icons';

const AgregarPagos = ({ navigation }: any) => {
  // Estados para el formulario
  const [destinatario, setDestinatario] = useState("");
  const [concepto, setConcepto] = useState("");
  const [monto, setMonto] = useState("");

  // Función para "limpiar" y agregar otro (Simulación de guardado local)
  const handleAgregarOtro = () => {
    if (!destinatario || !concepto || !monto) {
      Alert.alert("Error", "Por favor completa todos los campos");
      return;
    }
    
    console.log("Pago registrado temporalmente:", { destinatario, concepto, monto });
    
    // Limpiamos los campos para el siguiente
    setDestinatario("");
    setConcepto("");
    setMonto("");
    Alert.alert("Éxito", "Pago agregado a la lista temporal.");
  };

  const handleFinalizar = () => {
    // Aquí se ejecutaría la lógica de la Base de Datos
    Alert.alert(
      "Confirmación", 
      "¿Deseas guardar todos los pagos en el sistema?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Guardar", onPress: () => {
            /* PASO A BASE DE DATOS:
               Aquí llamarías a tu función de Supabase o Firebase.
               Ejemplo: const { error } = await supabase.from('pagos').insert([{...}])
            */
            navigation.goBack(); 
          } 
        }
      ]
    );
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header con botón de regreso */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#2D3748" />
          </TouchableOpacity>
          <Text style={styles.title}>Registrar Pagos</Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.label}>¿A quién se le paga?</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="person-outline" size={20} color="#A0AEC0" style={styles.inputIcon} />
            <TextInput 
              style={styles.input}
              placeholder="Ej. Proveedor de ganchos, CFE..."
              value={destinatario}
              onChangeText={setDestinatario}
            />
          </View>

          <Text style={styles.label}>Concepto del pago</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="receipt-outline" size={20} color="#A0AEC0" style={styles.inputIcon} />
            <TextInput 
              style={styles.input}
              placeholder="Ej. Pago de luz local, Insumos..."
              value={concepto}
              onChangeText={setConcepto}
            />
          </View>

          <Text style={styles.label}>Monto ($)</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="cash-outline" size={20} color="#A0AEC0" style={styles.inputIcon} />
            <TextInput 
              style={styles.input}
              placeholder="0.00"
              keyboardType="numeric"
              value={monto}
              onChangeText={setMonto}
            />
          </View>

          {/* Botón para agregar otro pago (Limpiar para el siguiente) */}
          <TouchableOpacity style={styles.secondaryBtn} onPress={handleAgregarOtro}>
            <Ionicons name="add-circle-outline" size={20} color="#E53E3E" />
            <Text style={styles.secondaryBtnText}>Agregar otro pago</Text>
          </TouchableOpacity>
        </View>

        {/* Botón de Guardar/Finalizar */}
        <TouchableOpacity style={styles.primaryBtn} onPress={handleFinalizar}>
          <Text style={styles.primaryBtnText}>Guardar y Finalizar</Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7FAFC', paddingHorizontal: 20 },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: 60, 
    marginBottom: 30 
  },
  backBtn: { 
    padding: 8, 
    backgroundColor: 'white', 
    borderRadius: 12, 
    elevation: 2,
    marginRight: 15 
  },
  title: { fontSize: 22, fontWeight: 'bold', color: '#2D3748' },
  
  formCard: { 
    backgroundColor: 'white', 
    borderRadius: 20, 
    padding: 20, 
    elevation: 3, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  label: { fontSize: 14, fontWeight: '600', color: '#4A5568', marginBottom: 8, marginTop: 15 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDF2F7',
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, paddingVertical: 12, fontSize: 16, color: '#2D3748' },
  
  secondaryBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginTop: 25, 
    padding: 10,
    borderWidth: 1,
    borderColor: '#E53E3E',
    borderStyle: 'dashed',
    borderRadius: 12
  },
  secondaryBtnText: { color: '#E53E3E', fontWeight: 'bold', marginLeft: 8 },
  
  primaryBtn: { 
    backgroundColor: '#E53E3E', 
    borderRadius: 15, 
    padding: 18, 
    alignItems: 'center', 
    marginTop: 30,
    elevation: 4
  },
  primaryBtnText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});

export default AgregarPagos;