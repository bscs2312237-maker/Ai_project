import { StyleSheet, Text, View } from "react-native";

export default function HintBox({ hint }) {

  return (
    <View style={styles.box}>
      <Text style={styles.text}>
        Hint: {hint}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({

  box: {
    backgroundColor: "#ffeaa7",
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },

  text: {
    fontSize: 16,
  },
});