import React from "react";

import { View, Text, StyleSheet } from "react-native";

export default function ProfileScreen() {

  const xp = 65;
  const level = xp > 80 ? "Advanced"
    : xp > 50 ? "Intermediate"
    : "Beginner";

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Player Profile
      </Text>

      <Text style={styles.text}>
        Level: {level}
      </Text>

      <Text style={styles.text}>
        XP: {xp}%
      </Text>

      <Text style={styles.text}>
        Completed Puzzles: 8
      </Text>

      <Text style={styles.text}>
        Hints Used: 3
      </Text>

      <View style={styles.barBackground}>
        <View style={[styles.barFill, { width: `${xp}%` }]} />
      </View>

      <Text style={styles.progressText}>
        Progress: {xp}%
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "white",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  text: {
    fontSize: 18,
    marginVertical: 8,
  },

  barBackground: {
    height: 20,
    backgroundColor: "#dfe6e9",
    borderRadius: 10,
    overflow: "hidden",
    marginTop: 20,
  },

  barFill: {
    height: "100%",
    backgroundColor: "#00b894",
  },

  progressText: {
    marginTop: 10,
    fontSize: 16,
  },
});