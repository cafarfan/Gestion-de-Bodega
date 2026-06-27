import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import { editarProducto } from "../../../services/ProductoService";

export default function EditarProductoScreen({ navigation, route }: any) {
  const { producto } = route.params;

  const [codigo, setCodigo] = useState(producto.codigo);
  const [nombre, setNombre] = useState(producto.nombre);
  const [descripcion, setDescripcion] = useState(producto.descripcion ?? "");
  const [cantidad, setCantidad] = useState(String(producto.cantidad));
  const [ubicacion, setUbicacion] = useState(producto.ubicacion);

const actualizarProducto = async () => {
  const respuesta = await editarProducto({
    id: producto.id,
    codigo,
    nombre,
    descripcion,
    cantidad: Number(cantidad),
    ubicacion,
  });

  if (respuesta?.success) {
    Alert.alert(
      "Éxito",
      "Producto actualizado correctamente.",
      [
        {
          text: "Aceptar",
          onPress: () => navigation.goBack(),
        },
      ]
    );
  } else {
    Alert.alert(
      "Error",
      respuesta?.mensaje ?? "No fue posible actualizar el producto."
    );
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Producto</Text>

      <TextInput
        style={styles.input}
        value={codigo}
        onChangeText={setCodigo}
        placeholder="Código"
      />

      <TextInput
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
        placeholder="Nombre"
      />

      <TextInput
        style={styles.input}
        value={descripcion}
        onChangeText={setDescripcion}
        placeholder="Descripción"
      />

      <TextInput
        style={styles.input}
        value={cantidad}
        onChangeText={setCantidad}
        keyboardType="numeric"
        placeholder="Cantidad"
      />

      <TextInput
        style={styles.input}
        value={ubicacion}
        onChangeText={setUbicacion}
        placeholder="Ubicación"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={actualizarProducto}
      >
        <Text style={styles.buttonText}>Actualizar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F4F6F8",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0F4C81",
    marginBottom: 25,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
  },

  button: {
    backgroundColor: "#0F4C81",
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});




