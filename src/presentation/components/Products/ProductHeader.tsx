import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface Props {
  title: string;
  onBack?: () => void;
}

export default function ProductHeader({ title, onBack }: Props) {
  return (
    <View style={styles.header}>

      <TouchableOpacity onPress={onBack}>
        <MaterialIcons
          name="arrow-back"
          size={26}
          color="#FFFFFF"
        />
      </TouchableOpacity>

      <Text style={styles.title}>
        {title}
      </Text>

      <TouchableOpacity>
        <MaterialIcons
          name="more-vert"
          size={26}
          color="#FFFFFF"
        />
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  header: {
    height: 80,
    backgroundColor: "#0B5ED7",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },

});