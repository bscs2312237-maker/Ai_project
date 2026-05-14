import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";

import { askAI } from "../services/gemini";

export default function ChatbotScreen() {

  const [message, setMessage] = useState("");

  const [chat, setChat] = useState([]);

  const sendMessage = async () => {

    if (!message) return;

    const userMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: message,
    };

    setChat((prev) => [...prev, userMessage]);

    const aiReply = await askAI(message);

    const botMessage = {
      id: (Date.now() + 1).toString(),
      sender: "bot",
      text: aiReply,
    };

    setChat((prev) => [...prev, botMessage]);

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
            <Text style={styles.messageText}>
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

  userBubble: {
    backgroundColor: "#74b9ff",
    padding: 12,
    borderRadius: 10,
    marginVertical: 5,
    alignSelf: "flex-end",
    maxWidth: "80%",
  },

  botBubble: {
    backgroundColor: "#dfe6e9",
    padding: 12,
    borderRadius: 10,
    marginVertical: 5,
    alignSelf: "flex-start",
    maxWidth: "80%",
  },

  messageText: {
    fontSize: 16,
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
    fontSize: 18,
  },
});