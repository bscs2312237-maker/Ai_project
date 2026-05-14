
import {
    StyleSheet,
    Text,
    View,
} from "react-native";

import XPBar from "../components/XPBar";

export default function ProfileScreen() {

  const xp = 70;

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Player Profile
      </Text>

      <Text style={styles.text}>
        Current Level: Intermediate
      </Text>

      <Text style={styles.text}>
        Completed Puzzles: 12
      </Text>

      <Text style={styles.text}>
        Hints Used: 4
      </Text>

      <XPBar xp={xp} />

      <Text style={styles.text}>
        XP Progress: {xp}%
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
    marginVertical: 10,
  },
});