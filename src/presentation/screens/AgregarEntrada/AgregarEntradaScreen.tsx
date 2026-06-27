import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import { Picker } from "@react-native-picker/picker";

import { listarProductos } from "../../../services/ProductoService";
import { guardarEntrada } from "../../../services/EntradaService";
import ProductHeader from "../../components/Products/ProductHeader";

export default function AgregarEntradaScreen({ navigation }: any) {
  const [productos, setProductos] = useState<any[]>([]);
  const [productoId, setProductoId] = useState("");

  const [cantidad, setCantidad] = useState("");
  const [proveedor, setProveedor] = useState("");
  const [observacion, setObservacion] = useState("");
  const [usuario, setUsuario] = useState("Administrador");
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    const datos = await listarProductos();
    setProductos(datos);

    if (datos.length > 0) {
      setProductoId(String(datos[0].id));
    }
  };

  const guardar = async () => {
    // Validación de campos obligatorios
    if (productoId === "" || cantidad === "" || proveedor === "") {
      Alert.alert("Error", "Complete los campos obligatorios.");
      return;
    }

    // Validación de cantidad
    if (Number(cantidad) <= 0) {
      Alert.alert("Error", "La cantidad debe ser mayor que cero.");
      return;
    }

    // Validación del proveedor
    if (proveedor.trim().length < 3) {
      Alert.alert("Error", "Ingrese un proveedor válido.");
      return;
    }

    // Validación del usuario
    if (usuario.trim() === "") {
      Alert.alert("Error", "Ingrese el usuario.");
      return;
    }

    // Si todo está correcto, se envía a la API
    const respuesta = await guardarEntrada({
      producto_id: Number(productoId),
      cantidad: Number(cantidad),
      proveedor,
      observacion,
      usuario,
    });

    if (respuesta?.success) {

      setGuardando(false);

      Alert.alert("Correcto", "Entrada registrada.", [
        {
          text: "Aceptar",
          onPress: () => navigation.goBack(),
        },
      ]);
    } else {

      setGuardando(false);
      Alert.alert("Error", respuesta?.mensaje);
    }
  };

  return (
    <View style={styles.container}>
      <ProductHeader title="Nueva Entrada" onBack={() => navigation.goBack()} />

      <Text style={styles.label}>Producto</Text>

      <View style={styles.picker}>
        <Picker
          selectedValue={productoId}
          onValueChange={(itemValue) => setProductoId(String(itemValue))}
        >
          {productos.map((item) => (
            <Picker.Item key={item.id} label={item.nombre} value={item.id} />
          ))}
        </Picker>
      </View>

      <Text style={styles.label}>Cantidad</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={cantidad}
        onChangeText={setCantidad}
      />

      <Text style={styles.label}>Proveedor</Text>

      <TextInput
        style={styles.input}
        value={proveedor}
        onChangeText={setProveedor}
      />

      <Text style={styles.label}>Observación</Text>

      <TextInput
        style={styles.input}
        value={observacion}
        onChangeText={setObservacion}
      />

      <Text style={styles.label}>Usuario</Text>

      <TextInput
        style={styles.input}
        value={usuario}
        onChangeText={setUsuario}
        placeholder="Usuario"
      />

      <TouchableOpacity style={styles.button} onPress={guardar} disabled={guardando}>
        <Text style={styles.buttonText}>{guardando ? "Guardando..." : "Guardar Entrada"}</Text>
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
    marginBottom: 25,
  },

  label: {
    fontWeight: "bold",
    marginBottom: 5,
    marginTop: 10,
  },

  picker: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    elevation: 2,
  },

  input: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 15,
    marginTop: 5,
    elevation: 2,
  },

  button: {
    marginTop: 30,
    backgroundColor: "#0F4C81",
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },
});
