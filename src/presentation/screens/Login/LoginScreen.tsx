import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function LoginScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        ADN LOGÍSTICA
        </Text>

      <Text style={styles.subtitle}>
        Gestión de Bodega
        </Text>

      <TextInput placeholder="Correo electrónico" 
      style={styles.input} 
      />

      <TextInput
        placeholder="Contraseña"
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Dashboard")}
      >
        <Text style={styles.buttonText}>
          Inciar sesión
          </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#F4F6F8",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0F4C81",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 18,
    marginBottom: 40,
    textAlign: "center",
    color: "#555",
  },

  input: {
    borderWidth: 1,
    borderColor: "#CCC",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    backgroundColor: "#FFF",
  },

  button: {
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
