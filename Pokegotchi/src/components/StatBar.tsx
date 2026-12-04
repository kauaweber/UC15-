import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, ProgressBar } from "react-native-paper";

type Props = {
  label: string;
  value: number;
  color: string;
};

export default function StatBar({ label, value, color }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text>{label}</Text>
        <Text>{value}/100</Text>
      </View>

      <ProgressBar
        progress={value / 100}
        color={color}
        style={styles.bar}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 7,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  bar: {
    height: 10,
    borderRadius: 8,
    backgroundColor: "#E5EAF0",
  },
});