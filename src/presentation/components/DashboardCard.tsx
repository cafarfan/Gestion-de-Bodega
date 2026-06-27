import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";

import { MaterialIcons } from "@expo/vector-icons";

interface Props {
  title: string;
  icon: any;
  onPress: () => void;
}

export default function DashboardCard({ title, icon, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.iconContainer}>
        <MaterialIcons name={icon} size={32} color="#0B5ED7" />
      </View>

      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "30%",
    height: 105,

    backgroundColor: "#FFF",

    borderRadius: 10,

    justifyContent: "center",

    alignItems: "center",

    marginBottom: 15,

    elevation: 3,
  },

  iconContainer: {
    marginBottom: 8,
  },

  title: {
    fontWeight: "600",

    fontSize: 13,

    textAlign: "center",
  },
});
