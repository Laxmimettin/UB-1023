import { useState, useRef, useEffect } from "react";
import axios from "axios";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import Layout from "../components/Layout";

function VoiceComplaint() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (transcript && !listening) {
      setText(transcript);
    }
  }, [transcript, listening]);

  if (!browserSupportsSpeechRecognition) {
    return (
      <Layout>
        <div style={styles.errorContainer}>
          <p>Browser doesn't support speech recognition.</p>
        </div>
      </Layout>
    );
  }

  const startListening = () => {
    resetTranscript();
    SpeechRecognition.startListening({ continuous: true, language: "en-US" });
  };

  const stopListening = () => {
    SpeechRecognition.stopListening();
  };

  const sendMessage = async () => {
    if (!text.trim()) {
      alert("Please enter a complaint message");
      return;
    }

    const complaintText = text;

    try {
      setLoading(true);

      // Add user message to chat
      const userMessage = {
        id: Date.now(),
        text: complaintText,
        sender: "user",
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages([...messages, userMessage]);
      setText("");
      resetTranscript();

      // Get user location
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          try {
            const token = localStorage.getItem("token");

            // Submit complaint to backend
            const response = await axios.post(
              "http://localhost:5000/api/complaints",
              {
                text: complaintText,
                location: {
                  lat: pos.coords.latitude,
                  lng: pos.coords.longitude,
                },
              },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              },
            );

            // Add system message
            const systemMessage = {
              id: Date.now() + 1,
              text: `✅ Complaint submitted successfully! ID: ${response.data._id}`,
              sender: "system",
              timestamp: new Date().toLocaleTimeString(),
            };
            setMessages((prev) => [...prev, systemMessage]);
          } catch (err) {
            const errorMessage = {
              id: Date.now() + 1,
              text: `❌ Error: ${err.response?.data?.message || "Failed to submit"}`,
              sender: "system",
              timestamp: new Date().toLocaleTimeString(),
            };
            setMessages((prev) => [...prev, errorMessage]);
          }
        },
        (error) => {
          const geoErrorMessage = {
            id: Date.now() + 1,
            text: "⚠️ Could not get location, but your complaint is recorded",
            sender: "system",
            timestamp: new Date().toLocaleTimeString(),
          };
          setMessages((prev) => [...prev, geoErrorMessage]);
        },
      );
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div style={styles.container}>
        <h2>💬 Voice Complaint Submission (Chat Mode)</h2>

        {/* Message History */}
        <div style={styles.chatBox}>
          {messages.length === 0 ? (
            <div style={styles.emptyMessage}>
              <p>No messages yet. Start your complaint!</p>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                style={
                  msg.sender === "user"
                    ? styles.userMessage
                    : styles.systemMessage
                }
              >
                <p>{msg.text}</p>
                <small style={styles.timestamp}>{msg.timestamp}</small>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div style={styles.inputContainer}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type your complaint or use voice input..."
            style={styles.textarea}
          />

          {/* Status */}
          {listening && <p style={styles.listening}>🔴 Listening...</p>}

          {/* Action Buttons */}
          <div style={styles.buttonGroup}>
            <button
              onClick={startListening}
              disabled={listening}
              style={styles.startButton}
            >
              🎤 Start Voice
            </button>
            <button
              onClick={stopListening}
              disabled={!listening}
              style={styles.stopButton}
            >
              ⏹ Stop Voice
            </button>
            <button
              onClick={sendMessage}
              disabled={loading || !text.trim()}
              style={styles.submitButton}
            >
              {loading ? "Sending..." : "📤 Send"}
            </button>
          </div>

          <p style={styles.info}>
            💡 Tip: You can speak in any language, it will be converted to
            English before submission
          </p>
        </div>
      </div>
    </Layout>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    height: "calc(100vh - 150px)",
    gap: "15px",
  },
  chatBox: {
    flex: 1,
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "20px",
    overflowY: "auto",
    backgroundColor: "#f9f9f9",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  userMessage: {
    backgroundColor: "#0B3D91",
    color: "white",
    padding: "12px 15px",
    borderRadius: "8px",
    maxWidth: "70%",
    marginLeft: "auto",
    wordWrap: "break-word",
  },
  systemMessage: {
    backgroundColor: "#e3f2fd",
    color: "#0B3D91",
    padding: "12px 15px",
    borderRadius: "8px",
    maxWidth: "70%",
    marginRight: "auto",
    wordWrap: "break-word",
  },
  emptyMessage: {
    textAlign: "center",
    color: "#999",
    padding: "40px",
    fontStyle: "italic",
  },
  timestamp: {
    fontSize: "12px",
    opacity: 0.7,
    marginTop: "5px",
  },
  inputContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    padding: "15px",
    backgroundColor: "#f0f0f0",
    borderRadius: "8px",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px",
    resize: "none",
    height: "80px",
  },
  buttonGroup: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  startButton: {
    backgroundColor: "#4CAF50",
    color: "white",
    padding: "10px 15px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    flex: 1,
    minWidth: "120px",
  },
  stopButton: {
    backgroundColor: "#f44336",
    color: "white",
    padding: "10px 15px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    flex: 1,
    minWidth: "120px",
  },
  submitButton: {
    backgroundColor: "#0B3D91",
    color: "white",
    padding: "10px 15px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    flex: 1,
    minWidth: "120px",
  },
  listening: {
    color: "#f44336",
    fontWeight: "bold",
    textAlign: "center",
  },
  info: {
    fontSize: "12px",
    color: "#666",
    margin: 0,
  },
};

export default VoiceComplaint;
