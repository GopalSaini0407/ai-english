export default function MicButton({ onClick }) {
    return (
      <button
        onClick={onClick}
        style={{
          fontSize: "24px",
          padding: "15px 30px",
          borderRadius: "10px",
          cursor: "pointer",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
        }}
      >
        🎤 Speak
      </button>
    );
  }