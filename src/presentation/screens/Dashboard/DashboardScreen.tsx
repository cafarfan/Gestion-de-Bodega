import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from "react-native";

import { MaterialIcons } from "@expo/vector-icons";
import DashboardCard from "../../components/DashboardCard";

export default function DashboardScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}

      <View style={styles.header}>
        <TouchableOpacity>
          <MaterialIcons name="menu" size={28} color="#743d3d" />
        </TouchableOpacity>

        <Text style={styles.logo}>ADN LOGÍSTICA</Text>

        <TouchableOpacity>
          <MaterialIcons name="notifications" size={25} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Bienvenida */}

      <View style={styles.welcome}>
        <Text style={styles.name}>Hola, Carlos</Text>

        <Text style={styles.subtitle}>Bienvenido al sistema</Text>
      </View>

      {/* Tarjetas */}

      <View style={styles.grid}>
        <DashboardCard
          title="Inventario"
          icon="inventory"
          onPress={() => navigation.navigate("Inventario")}
        />

        <DashboardCard
          title="Productos"
          icon="shopping-bag"
          onPress={() => navigation.navigate("Productos")}
        />

        <DashboardCard
          title="Entradas"
          icon="input"
          onPress={() => navigation.navigate("Entradas")}
        />

        <DashboardCard
          title="Salidas"
          icon="output"
          onPress={() => navigation.navigate("Salidas")}
        />

        <DashboardCard 
        title="Reportes" 
        icon="description" 
        onPress={() => {}} 
        />

        <DashboardCard 
        title="Usuarios" 
        icon="person" 
        onPress={() => {}} 
        />

        <DashboardCard 
        title="Historial" 
        icon="history" 
        onPress={() => {}} />

        <DashboardCard 
        title="Sincronizar" 
        icon="sync" 
        onPress={() => {}} />
      </View>

      <Text style={styles.version}>Versión 1.0.0</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
  },

  header: {
    height: 80,
    backgroundColor: "#0B5ED7",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  logo: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 18,
  },

  welcome: {
    padding: 20,
  },

  name: {
    fontSize: 28,
    fontWeight: "bold",
  },

  subtitle: {
    marginTop: 5,
    color: "#777",
    fontSize: 16,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
    paddingHorizontal: 10,
    marginTop: 10,
  },

  version: {
    textAlign: "center",
    marginTop: "auto",
    marginBottom: 20,
    color: "#777",
  },
});
