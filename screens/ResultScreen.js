
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function ResultScreen({
  route,
  navigation,
}) {

  const {
    correct,
    score,
    nextDifficulty,
  } = route.params;

  return (

    <View style={styles.container}>

      <Text style={styles.result}>

        {
          correct
            ? "Correct Answer!"
            : "Incorrect Answer"
        }

      </Text>

      <Text style={styles.score}>
        Score: {score}
      </Text>

      <Text style={styles.level}>
        Recommended Difficulty:
        {" "}
        {nextDifficulty}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.navigate("Puzzle")
        }
      >
        <Text style={styles.buttonText}>
          Next Puzzle
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#dfe6e9",
    padding: 20,
  },

  result: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  score: {
    fontSize: 24,
    marginBottom: 10,
  },

  level: {
    fontSize: 20,
    marginBottom: 30,
  },

  button: {
    backgroundColor: "#6c5ce7",
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});