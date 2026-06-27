import React, { useState, useCallback } from "react";
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Text,
} from "react-native";

import { useFocusEffect } from "@react-navigation/native";

import ProductHeader from "../../components/Products/ProductHeader";
import EntradaCard from "../../components/Entradas/EntradaCard";

import { listarEntradas } from "../../../services/EntradaService";

export default function EntradasScreen({ navigation }: any) {

  const [entradas, setEntradas] = useState<any[]>([]);

  const cargarEntradas = async () => {

    const datos = await listarEntradas();

    setEntradas(datos);

  };

  useFocusEffect(

    useCallback(() => {

      cargarEntradas();

    }, [])

  );

  return (

    <View style={styles.container}>

      <ProductHeader
        title="Entradas"
        onBack={() => navigation.navigate("Dashboard")}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("AgregarEntrada")}
      >
        <Text style={styles.buttonText}>
          + Nueva Entrada
        </Text>
      </TouchableOpacity>

      <ScrollView>

        {entradas.map((entrada) => (

          <EntradaCard
            key={entrada.id}
            entrada={entrada}
          />

        ))}

      </ScrollView>

    </View>

  );

}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#F4F6F8",
  },

  button:{
    backgroundColor:"#0F4C81",
    margin:15,
    padding:15,
    borderRadius:10,
  },

  buttonText:{
    color:"#FFF",
    textAlign:"center",
    fontWeight:"bold",
    fontSize:16,
  }

});