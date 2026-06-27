import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

import { eliminarProducto } from "../../../services/ProductoService";

export default function ProductCard({ producto, navigation, onDelete, }: any) {
  const eliminar = () => {
    Alert.alert("Eliminar producto", `¿Deseas eliminar ${producto.nombre}?`, [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: async () => {
          const respuesta = await eliminarProducto(producto.id);

          if (respuesta.success) {
            Alert.alert("Éxito", "Producto eliminado correctamente.");

            onDelete();
          } else {
            Alert.alert("Error", respuesta.mensaje);
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <MaterialIcons name="inventory" size={28} color="#0F4C81" />

        <Text style={styles.nombre}>{producto.nombre}</Text>
      </View>

      <Text style={styles.texto}>Código: {producto.codigo}</Text>

      <Text style={styles.texto}>Cantidad: {producto.cantidad}</Text>

      <Text style={styles.texto}>Ubicación: {producto.ubicacion}</Text>

      <View style={styles.botones}>
        <TouchableOpacity
          style={styles.editar}
          onPress={() =>
            navigation.navigate("EditarProducto", {
              producto,
            })
          }
        >
          <MaterialIcons name="edit" size={20} color="#FFFFFF" />

          <Text style={styles.textoBoton}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.eliminar} onPress={eliminar}>
          <MaterialIcons name="delete" size={20} color="#FFFFFF" />

          <Text style={styles.textoBoton}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 18,
    borderRadius: 12,
    elevation: 3,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  nombre: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 10,
    color: "#0F4C81",
  },

  texto: {
    fontSize: 16,
    marginTop: 5,
  },

  botones: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  },

  editar: {
    backgroundColor: "#2196F3",
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderRadius: 8,
  },

  eliminar: {
    backgroundColor: "#E53935",
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderRadius: 8,
  },

  textoBoton: {
    color: "#FFFFFF",
    marginLeft: 6,
    fontWeight: "bold",
  },
});
