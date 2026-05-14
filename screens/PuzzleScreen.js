import { useState } from "react";

import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import HintBox from "../components/HintBox";
import PuzzleCard from "../components/PuzzleCard";

import { puzzles } from "../data/puzzles";

import { adjustDifficulty } from "../utils/aiLogic";
import { calculateScore } from "../utils/scoring";

export default function PuzzleScreen({ navigation }) {

  const [currentPuzzle] = useState(puzzles[0]);

  const [answer, setAnswer] = useState("");

  const [showHint, setShowHint] = useState(false);

  const [hintsUsed, setHintsUsed] = useState(0);

  const checkAnswer = () => {

    const correct =
      answer
        .toLowerCase()
        .includes(currentPuzzle.answer);

    const score =
      calculateScore(correct, hintsUsed);

    const nextDifficulty =
      adjustDifficulty(score, hintsUsed);

    navigation.navigate("Result", {
      correct,
      score,
      nextDifficulty,
    });
  };

  const handleHint = () => {
    setShowHint(true);
    setHintsUsed(hintsUsed + 1);
  };

  return (

    <View style={styles.container}>

      <PuzzleCard
        question={currentPuzzle.question}
      />

      <TextInput
        style={styles.input}
        placeholder="Write code here"
        multiline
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
        onPress={handleHint}
      >
        <Text style={styles.buttonText}>
          Get Hint
        </Text>
      </TouchableOpacity>

      {
        showHint &&
        <HintBox hint={currentPuzzle.hint} />
      }

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f6fa",
  },

  input: {
    backgroundColor: "white",
    height: 150,
    borderRadius: 10,
    padding: 10,
    marginTop: 20,
    textAlignVertical: "top",
  },

  button: {
    backgroundColor: "#0984e3",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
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
    fontSize: 16,
  },
});