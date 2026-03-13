import { useState } from "react";
import MicButton from "./components/MicButton";
import ChatBubble from "./components/ChatBubble";
import { getCorrection } from "./services/correction";

export default function App() {
  const [chat, setChat] = useState([]);

  const startListening = () => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";

    recognition.onresult = async (event) => {
      const userText = event.results[0][0].transcript;

      // User message add
      setChat((prev) => [...prev, { text: userText, sender: "user" }]);

      // Backend call
      const corrected = await getCorrection(userText);

      // AI message add
      setChat((prev) => [...prev, { text: corrected, sender: "ai" }]);

      // Voice reply
      speak(corrected);
    };

    recognition.start();
  };

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    speechSynthesis.speak(utterance);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", textAlign: "center" }}>
      <h1>AI English Tutor</h1>
      <MicButton onClick={startListening} />

      <div style={{ marginTop: "30px" }}>
        {chat.map((c, idx) => (
          <ChatBubble key={idx} text={c.text} sender={c.sender} />
        ))}
      </div>
    </div>
  );
}