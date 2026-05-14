import axios from "axios";

const API_KEY = "AIzaSyDz2WGjQ1WPpmAliKNm9bK-PkO5uHX_0_0";

export async function askAI(message) {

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

    return response.data.candidates[0]
      .content.parts[0].text;

  } catch (error) {

    console.log(error);

    return "AI is unavailable right now.";

  }
}