export default function ChatBubble({ text, sender }) {
    const bgColor = sender === "user" ? "#DCF8C6" : "#E8E8E8";
    const align = sender === "user" ? "right" : "left";
  
    return (
      <div
        style={{
          textAlign: align,
          margin: "10px",
          padding: "10px 20px",
          backgroundColor: bgColor,
          borderRadius: "20px",
          maxWidth: "70%",
          display: "inline-block",
        }}
      >
        {text}
      </div>
    );
  }