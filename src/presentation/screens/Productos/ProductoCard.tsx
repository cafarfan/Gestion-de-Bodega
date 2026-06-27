import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function ProductoCard({ producto }: any) {
  return (
    <View style={styles.card}>
        
      <Text>Código: {producto.codigo}</Text>

      <Text>Nombre: {producto.nombre}</Text>

      <Text>Cantidad: {producto.cantidad}</Text>

      <Text>Ubicación: {producto.ubicacion}</Text>

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.textButton}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton}>
          <Text style={styles.textButton}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    marginBottom: 15,
    borderRadius: 12,
    elevation: 3,
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

  editButton: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 8,
  },

  deleteButton: {
    backgroundColor: "#E53935",
    padding: 10,
    borderRadius: 8,
  },

  textButton: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
