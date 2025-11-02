import React from "react";
import { StyleSheet, Text, View } from "react-native";

const about = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>About Screen</Text>
    </View>
  );
};

export default about;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1db4c5ff",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 25,
    fontWeight: 800,
    color: "#fff",
  },
});
