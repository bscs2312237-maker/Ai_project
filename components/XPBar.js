import { StyleSheet, View } from "react-native";

export default function XPBar({ xp }) {

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.fill,
          { width: `${xp}%` }
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    width: "100%",
    height: 20,
    backgroundColor: "#dfe6e9",
    borderRadius: 10,
    overflow: "hidden",
    marginVertical: 10,
  },

  fill: {
    height: "100%",
    backgroundColor: "#00b894",
  },
});