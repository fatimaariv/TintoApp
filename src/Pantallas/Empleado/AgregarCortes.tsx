import React from "react";
import { View, Text, StyleSheet } from "react-native";

const AgregarCortes = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Pantalla para agregar cortes</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    text: {
        fontSize: 18,
        fontWeight: "bold",
    },
});

export default AgregarCortes;