import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";

import { useFocusEffect } from "@react-navigation/native";
import { MaterialIcons } from "@expo/vector-icons";

import ProductHeader from "../../components/Products/ProductHeader";
import ProductCard from "../../components/Products/ProductCard";
import { listarProductos } from "../../../services/ProductoService";

export default function ProductosScreen({ navigation }: any) {
  const [productos, setProductos] = useState<any[]>([]);
  const [buscar, setBuscar] = useState("");

  const productosFiltrados = productos.filter((producto: any) =>
    producto.nombre.toLowerCase().includes(buscar.toLowerCase()),
  );

  const cargarProductos = async () => {
    const datos = await listarProductos();
    setProductos(datos);
  };

  useFocusEffect(
    useCallback(() => {
      cargarProductos();
    }, []),
  );

  return (
    <View style={styles.container}>
      <ProductHeader
        title="Productos"
        onBack={() => navigation.navigate("Dashboard")}
      />

      <View style={styles.searchContainer}>
        <MaterialIcons name="search" size={22} color="#777" />

        <TextInput
          placeholder="Buscar producto..."
          value={buscar}
          onChangeText={setBuscar}
          style={styles.input}
        />
      </View>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate("AgregarProducto")}
      >
        <MaterialIcons name="add" size={20} color="#FFFFFF" />

        <Text style={styles.addButtonText}>Nuevo</Text>
      </TouchableOpacity>

      <ScrollView>
        {productosFiltrados.map((producto) => (
          <ProductCard
            key={producto.id}
            producto={producto}
            navigation={navigation}
            onDelete={cargarProductos}
          />
        ))}
      </ScrollView>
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
    marginBottom: 20,
    color: "#0F4C81",
  },

  addButton: {
    backgroundColor: "#0F4C81",
    padding: 10,
    borderRadius: 10,
    marginBottom: 20,
  },

  addButtonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    margin: 15,
    borderRadius: 10,
    paddingHorizontal: 10,
    elevation: 2,
  },

  input: {
    flex: 1,
    height: 45,
    marginLeft: 10,
  },
});
