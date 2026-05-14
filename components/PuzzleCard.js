import { StyleSheet, Text, View } from "react-native";

export default function PuzzleCard({ question }) {

  return (
    <View style={styles.card}>
      <Text style={styles.question}>
        {question}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    marginVertical: 10,
    elevation: 4,
  },

  question: {
    fontSize: 18,
    fontWeight: "bold",
  },
});