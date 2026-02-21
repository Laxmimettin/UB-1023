import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import { translateToEnglish } from "../utils/translator";

function Dashboard() {
  const [messages, setMessages] = useState([
    {
      id: 0,
      text: "👋 Welcome! I'm your Smart City Assistant. You can file complaints about road issues, water problems, electricity, public safety, and more. Just type or speak your complaint.",
      sender: "system",
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [usingSpeech, setUsingSpeech] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [district, setDistrict] = useState("");
  const [city, setCity] = useState("");
  const [village, setVillage] = useState("");
  const [totalComplaints, setTotalComplaints] = useState(0);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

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
    fetchTotalComplaints();
  }, []);

  const fetchTotalComplaints = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/complaints/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTotalComplaints(res.data.length);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const handleTranslation = async () => {
      if (transcript && usingSpeech) {
        if (currentLanguage === 'en') {
          setText(transcript);
        } else {
          const translated = await translateToEnglish(transcript, currentLanguage);
          setText(translated);
        }
      }
    };
    handleTranslation();
  }, [transcript, usingSpeech, currentLanguage]);

  const startListening = () => {
    resetTranscript();
    setText("");
    setUsingSpeech(true);
    setCurrentLanguage('en');
    SpeechRecognition.startListening({
      continuous: true,
      language: "en-US",
    });
  };

  const startListeningKannada = () => {
    resetTranscript();
    setText("");
    setUsingSpeech(true);
    setCurrentLanguage('kn');
    SpeechRecognition.startListening({
      continuous: true,
      language: "kn-IN",
    });
  };

  const startListeningHindi = () => {
    resetTranscript();
    setText("");
    setUsingSpeech(true);
    setCurrentLanguage('hi');
    SpeechRecognition.startListening({
      continuous: true,
      language: "hi-IN",
    });
  };

  const stopListening = () => {
    SpeechRecognition.stopListening();
    setUsingSpeech(false);
  };

  const sendComplaint = async () => {
    const complaintText = text.trim();

    if (!complaintText || !district || !city || !village) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          text: "❌ Please fill all fields: complaint, district, city, and village",
          sender: "system",
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
      return;
    }

    try {
      setLoading(true);

      const userMessage = {
        id: Date.now(),
        text: complaintText,
        sender: "user",
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, userMessage]);
      setText("");
      resetTranscript();

      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          try {
            const token = localStorage.getItem("token");

            const response = await axios.post(
              "http://localhost:5000/api/complaints",
              {
                text: complaintText,
                location: {
                  lat: pos.coords.latitude,
                  lng: pos.coords.longitude,
                  district,
                  city,
                  village,
                  address: `${village}, ${city}, ${district}`,
                },
              },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              },
            );

            const systemMessage = {
              id: Date.now() + 1,
              text: `✅ Complaint Submitted!\n📋 Category: ${response.data.category}\n🏢 Department: ${response.data.department}\n📌 ID: ${response.data._id}`,
              sender: "system",
              timestamp: new Date().toLocaleTimeString(),
            };
            setMessages((prev) => [...prev, systemMessage]);
            fetchTotalComplaints();
          } catch (err) {
            const errorMessage = {
              id: Date.now() + 1,
              text: `❌ Error: ${err.response?.data?.error || "Failed to submit"}`,
              sender: "system",
              timestamp: new Date().toLocaleTimeString(),
            };
            setMessages((prev) => [...prev, errorMessage]);
          }
        },
        (error) => {
          const geoErrorMessage = {
            id: Date.now() + 1,
            text: "⚠️ Could not get GPS location, but your complaint is recorded",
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

  if (!browserSupportsSpeechRecognition) {
    return (
      <div style={styles.fullContainer}>
        <div style={styles.errorContainer}>
          <p>⚠️ Your browser doesn't support voice input.</p>
          <p>You can still type your complaints.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.fullContainer}>
      <div style={styles.topBar}>
        <div style={styles.topLeft}>
          <h2 style={styles.topTitle}>🏛 Smart City Portal</h2>
        </div>
        <div style={styles.topRight}>
          <span style={styles.complaintCount}>📋 Total: {totalComplaints}</span>
          <button onClick={() => navigate("/my-complaints")} style={styles.topBtn}>
            My Complaints
          </button>
          <button onClick={() => {
            localStorage.clear();
            navigate("/");
          }} style={styles.logoutBtn}>
            🚪 Logout
          </button>
        </div>
      </div>

      <div style={styles.container}>
        <h2 style={styles.title}>💬 File Your Complaint</h2>

        <div style={styles.locationInputs}>
          <input
            type="text"
            placeholder="District *"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            style={styles.locationInput}
          />
          <input
            type="text"
            placeholder="City/Town *"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={styles.locationInput}
          />
          <input
            type="text"
            placeholder="Village/Area *"
            value={village}
            onChange={(e) => setVillage(e.target.value)}
            style={styles.locationInput}
          />
        </div>

        <div style={styles.chatBox}>
          {messages.map((msg) => (
            <div key={msg.id} style={msg.sender === "user" ? styles.userMsg : styles.systemMsg}>
              <p style={styles.msgText}>{msg.text}</p>
              <small style={styles.timestamp}>{msg.timestamp}</small>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div style={styles.inputArea}>
          {listening && (
            <div style={styles.listeningIndicator}>
              🔴 Listening... <span style={styles.pulse}>●</span>
            </div>
          )}

          <div style={styles.textInputContainer}>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendComplaint();
                }
              }}
              placeholder="Type your complaint or click 🎤 to speak..."
              style={styles.textarea}
            />
          </div>

          <div style={styles.buttonGroup}>
            <button
              onClick={startListening}
              disabled={listening || usingSpeech || loading}
              style={{
                ...styles.btn,
                ...styles.voiceBtn,
              }}
            >
              🎤 English
            </button>

            <button
              onClick={startListeningHindi}
              disabled={listening || usingSpeech || loading}
              style={{
                ...styles.btn,
                ...styles.voiceBtn,
              }}
            >
              🎤 हिंदी
            </button>

            <button
              onClick={startListeningKannada}
              disabled={listening || usingSpeech || loading}
              style={{
                ...styles.btn,
                ...styles.voiceBtn,
              }}
            >
              🎤 ಕನ್ನಡ
            </button>

            {usingSpeech && (
              <button
                onClick={stopListening}
                style={{
                  ...styles.btn,
                  backgroundColor: "#FF6B6B",
                }}
              >
                ⏹ Stop
              </button>
            )}

            <button
              onClick={sendComplaint}
              disabled={loading || !text.trim()}
              style={{
                ...styles.btn,
                ...styles.sendBtn,
                opacity: loading || !text.trim() ? 0.5 : 1,
              }}
            >
              {loading ? "📤 Sending..." : "📤 Send"}
            </button>
          </div>

          <p style={styles.helpText}>
            💡 Speak in English, Hindi (हिंदी), or Kannada (ಕನ್ನಡ) - Auto-translates to English
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  fullContainer: {
    minHeight: "100vh",
    backgroundColor: "#f4f6f9",
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#0B3D91",
    color: "white",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  topLeft: {
    display: "flex",
    alignItems: "center",
  },
  topTitle: {
    margin: 0,
    fontSize: "22px",
  },
  topRight: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
  complaintCount: {
    fontSize: "14px",
    fontWeight: "500",
  },
  topBtn: {
    padding: "8px 16px",
    backgroundColor: "#1E90FF",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  },
  logoutBtn: {
    padding: "8px 16px",
    backgroundColor: "#d32f2f",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  },
  container: {
    display: "flex",
    flexDirection: "column",
    height: "calc(100vh - 120px)",
    maxWidth: "900px",
    margin: "0 auto",
    padding: "20px",
    gap: "15px",
  },
  title: {
    textAlign: "center",
    color: "#0B3D91",
    marginBottom: "0px",
  },
  locationInputs: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: "10px",
    marginBottom: "10px",
  },
  locationInput: {
    padding: "10px",
    borderRadius: "6px",
    border: "2px solid #0B3D91",
    fontSize: "14px",
  },
  chatBox: {
    flex: 1,
    border: "2px solid #0B3D91",
    borderRadius: "12px",
    padding: "20px",
    overflowY: "auto",
    backgroundColor: "#f8f9fa",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    boxShadow: "0 4px 12px rgba(11, 61, 145, 0.1)",
  },
  userMsg: {
    backgroundColor: "#0B3D91",
    color: "white",
    padding: "12px 16px",
    borderRadius: "12px",
    maxWidth: "70%",
    marginLeft: "auto",
    wordWrap: "break-word",
  },
  systemMsg: {
    backgroundColor: "#E3F2FD",
    color: "#0B3D91",
    padding: "12px 16px",
    borderRadius: "12px",
    maxWidth: "70%",
    marginRight: "auto",
    wordWrap: "break-word",
    border: "1px solid #0B3D91",
  },
  msgText: {
    margin: "0 0 5px 0",
    lineHeight: "1.4",
  },
  timestamp: {
    fontSize: "11px",
    opacity: 0.6,
  },
  inputArea: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    padding: "15px",
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  textInputContainer: {
    position: "relative",
  },
  textarea: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "2px solid #e0e0e0",
    fontSize: "14px",
    fontFamily: "Arial, sans-serif",
    resize: "none",
    height: "70px",
    boxSizing: "border-box",
  },
  buttonGroup: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  btn: {
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
    transition: "all 0.3s",
  },
  voiceBtn: {
    backgroundColor: "#4CAF50",
    color: "white",
    flex: "0 1 auto",
    minWidth: "100px",
  },
  sendBtn: {
    backgroundColor: "#0B3D91",
    color: "white",
    flex: 1,
    minWidth: "120px",
  },
  listeningIndicator: {
    color: "#f44336",
    fontWeight: "bold",
    textAlign: "center",
    padding: "8px",
    backgroundColor: "#ffebee",
    borderRadius: "6px",
    fontSize: "14px",
  },
  pulse: {
    display: "inline-block",
    animation: "pulse 1s infinite",
  },
  helpText: {
    fontSize: "12px",
    color: "#666",
    margin: "5px 0 0 0",
    textAlign: "center",
  },
  errorContainer: {
    textAlign: "center",
    padding: "40px",
    color: "#666",
  },
};

export default Dashboard;
