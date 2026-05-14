import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function PuzzleScreen() {

  const [answer, setAnswer] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const puzzle = {
    question: "Write a loop concept keyword in JavaScript",
    answer: "for",
    hint: "It starts with f and is used for repetition",
  };

  const checkAnswer = () => {

    const correct =
      answer.toLowerCase().includes(puzzle.answer);

    let finalScore = 100;

    if (!correct) finalScore -= 50;
    if (showHint) finalScore -= 20;

    setScore(finalScore);
  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Puzzle Challenge
      </Text>

      <Text style={styles.question}>
        {puzzle.question}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Type your answer..."
        value={answer}
        onChangeText={setAnswer}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={checkAnswer}
      >
        <Text style={styles.buttonText}>
          Submit Answer
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.hintButton}
        onPress={() => setShowHint(true)}
      >
        <Text style={styles.buttonText}>
          Get Hint
        </Text>
      </TouchableOpacity>

      {showHint && (
        <Text style={styles.hint}>
          💡 {puzzle.hint}
        </Text>
      )}

      {score !== null && (
        <Text style={styles.result}>
          Score: {score}
        </Text>
      )}

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f6fa",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  question: {
    fontSize: 18,
    marginBottom: 20,
  },

  input: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
  },

  button: {
    backgroundColor: "#0984e3",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    alignItems: "center",
  },

  hintButton: {
    backgroundColor: "#fdcb6e",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },

  hint: {
    marginTop: 15,
    fontSize: 16,
    color: "#2d3436",
  },

  result: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: "bold",
  },
});