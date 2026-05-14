import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function HomeScreen({ navigation }) {

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        CodeCombat Agent
      </Text>

      <Text style={styles.subtitle}>
        The Level Forge
      </Text>

      {/* Start Learning Button */}

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Puzzle")}
      >
        <Text style={styles.buttonText}>
          Start Learning
        </Text>
      </TouchableOpacity>

      {/* AI Tutor Button */}

      <TouchableOpacity
        style={styles.aiButton}
        onPress={() => navigation.navigate("Chatbot")}
      >
        <Text style={styles.buttonText}>
          AI Tutor
        </Text>
      </TouchableOpacity>

      {/* Profile Button */}

      <TouchableOpacity
        style={styles.profileButton}
        onPress={() => navigation.navigate("Profile")}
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
    padding: 20,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "white",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 20,
    color: "white",
    marginBottom: 50,
  },

  button: {
    backgroundColor: "#00b894",
    width: "85%",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginVertical: 10,
  },

  aiButton: {
    backgroundColor: "#0984e3",
    width: "85%",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginVertical: 10,
  },

  profileButton: {
    backgroundColor: "#fdcb6e",
    width: "85%",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginVertical: 10,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});