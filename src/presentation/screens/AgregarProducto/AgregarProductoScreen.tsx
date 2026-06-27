import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import { guardarProducto } from "../../../services/ProductoService";

export default function AgregarProductoScreen({ navigation }: any) {

  const [codigo, setCodigo] = useState("");
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [ubicacion, setUbicacion] = useState("");

 const registrarProducto = async () => {

  if (
    codigo === "" ||
    nombre === "" ||
    descripcion === "" ||
    cantidad === "" ||
    ubicacion === ""
  ) {
    Alert.alert("Error", "Todos los campos son obligatorios.");
    return;
  }

  const respuesta = await guardarProducto({
    codigo,
    nombre,
    descripcion,
    cantidad: Number(cantidad),
    ubicacion,
  });

  if (respuesta?.success) {

    Alert.alert(
      "Éxito",
      "Producto registrado correctamente."
    );

    navigation.goBack();

  } else {

    Alert.alert(
      "Error",
      respuesta?.mensaje || "No fue posible registrar el producto."
    );

  }

};

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Nuevo Producto
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Código"
        value={codigo}
        onChangeText={setCodigo}
      />

      <TextInput
        style={styles.input}
        placeholder="Nombre del producto"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Descripción"
        value={descripcion}
        onChangeText={setDescripcion}
      />

      <TextInput
        style={styles.input}
        placeholder="Cantidad"
        keyboardType="numeric"
        value={cantidad}
        onChangeText={setCantidad}
      />

      <TextInput
        style={styles.input}
        placeholder="Ubicación"
        value={ubicacion}
        onChangeText={setUbicacion}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={registrarProducto}
      >
        <Text style={styles.buttonText}>
          Guardar
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0F4C81",
    marginBottom: 30,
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
    marginTop: 20,
  },

  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },

});