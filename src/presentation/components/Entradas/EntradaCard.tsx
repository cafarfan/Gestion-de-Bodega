import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function EntradaCard({ entrada }: any) {
  return (
    <View style={styles.card}>

      <View style={styles.header}>
        <MaterialIcons
          name="login"
          size={28}
          color="#2E7D32"
        />

        <Text style={styles.producto}>
          {entrada.producto}
        </Text>
      </View>

      <Text style={styles.texto}>
        Cantidad: {entrada.cantidad}
      </Text>

      <Text style={styles.texto}>
        Proveedor: {entrada.proveedor}
      </Text>

      <Text style={styles.texto}>
        Usuario: {entrada.usuario}
      </Text>

      <Text style={styles.texto}>
        Fecha: {entrada.fecha}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  card:{
    backgroundColor:"#FFF",
    marginHorizontal:15,
    marginBottom:15,
    padding:18,
    borderRadius:12,
    elevation:3,
  },

  header:{
    flexDirection:"row",
    alignItems:"center",
    marginBottom:10,
  },

  producto:{
    fontSize:20,
    fontWeight:"bold",
    marginLeft:10,
    color:"#0F4C81",
  },

  texto:{
    fontSize:16,
    marginTop:5,
  },

});