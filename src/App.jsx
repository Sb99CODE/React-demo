import { useState } from "react";

function App() {
  const [topic, setTopic] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setDescription("");
    try {
      const res = await fetch("http://127.0.0.1:8000/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });
      const data = await res.json();
      if (data.description) setDescription(data.description);
      else setDescription("Error: " + data.error);
    } catch (err) {
      setDescription("Error connecting to backend.");
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        fontFamily: "sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "100vh",
        marginTop: "40px",
      }}
    >
      <div>
        <input
          type="text"
          placeholder="Enter a topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginRight: "10px",
            fontSize: "16px",
          }}
        />
        <button
          onClick={handleGenerate}
          disabled={loading}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#007bff",
            color: "white",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </div>

      <div
        style={{
          marginTop: "30px",
          width: "60%",
          whiteSpace: "pre-wrap",
          textAlign: "left",
          lineHeight: "1.5",
        }}
      >
        {description}
      </div>
    </div>
  );
}

export default App;



