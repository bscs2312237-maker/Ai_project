import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useRouter } from "expo-router";

export default function HomeScreen() {

  const router = useRouter();

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        CodeCombat Agent
      </Text>

      <Text style={styles.subtitle}>
        The Level Forge
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/puzzle")}
      >
        <Text style={styles.buttonText}>
          Start Learning
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.aiButton}
        onPress={() => router.push("/chatbot")}
      >
        <Text style={styles.buttonText}>
          AI Tutor
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.profileButton}
        onPress={() => router.push("/profile")}
      >
        <Text style={styles.buttonText}>
          View Profile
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
    backgroundColor: "#6c5ce7",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 18,
    color: "white",
    marginBottom: 40,
  },

  button: {
    backgroundColor: "#00b894",
    padding: 15,
    width: "80%",
    borderRadius: 10,
    marginVertical: 8,
    alignItems: "center",
  },

  aiButton: {
    backgroundColor: "#0984e3",
    padding: 15,
    width: "80%",
    borderRadius: 10,
    marginVertical: 8,
    alignItems: "center",
  },

  profileButton: {
    backgroundColor: "#fdcb6e",
    padding: 15,
    width: "80%",
    borderRadius: 10,
    marginVertical: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});