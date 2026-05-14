import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";

import axios from "axios";

const API_KEY = "YOUR_NEW_GEMINI_KEY";

export default function ChatbotScreen() {

  const [message, setMessage] = useState("");

  const [chat, setChat] = useState<any[]>([]);

  const sendMessage = async () => {

    if (!message) return;

    const userMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: message,
    };

    setChat((prev) => [...prev, userMessage]);

    try {

      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
        {
          contents: [
            {
              parts: [
                {
                  text: message,
                },
              ],
            },
          ],
        }
      );

      const aiText =
        response.data.candidates[0]
          .content.parts[0].text;

      const botMessage = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: aiText,
      };

      setChat((prev) => [...prev, botMessage]);

    } catch (error) {

      console.log(error);

    }

    setMessage("");
  };

  return (

    <View style={styles.container}>

      <FlatList
        data={chat}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (

          <View
            style={
              item.sender === "user"
                ? styles.userBubble
                : styles.botBubble
            }
          >
            <Text>
              {item.text}
            </Text>
          </View>

        )}
      />

      <TextInput
        style={styles.input}
        placeholder="Ask AI Tutor..."
        value={message}
        onChangeText={setMessage}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={sendMessage}
      >
        <Text style={styles.buttonText}>
          Send
        </Text>
      </TouchableOpacity>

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
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },

  button: {
    backgroundColor: "#6c5ce7",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },

  userBubble: {
    backgroundColor: "#74b9ff",
    padding: 10,
    borderRadius: 10,
    marginVertical: 5,
    alignSelf: "flex-end",
  },

  botBubble: {
    backgroundColor: "#dfe6e9",
    padding: 10,
    borderRadius: 10,
    marginVertical: 5,
    alignSelf: "flex-start",
  },
});