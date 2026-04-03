import { useState } from "react";

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  // console.log("Token: ", import.meta.env.VITE_HF_TOKEN);
  const askAI = async () => {
    // console.log("Token1: ", import.meta.env.VITE_HF_TOKEN)
    try {
      const res = await fetch("https://router.huggingface.co/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${import.meta.env.VITE_HF_TOKEN}`,
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b:groq",
          messages: [
            { role: "user", content: question }
          ],
        }),
      });

      const data = await res.json();

      if (data.error) {
        throw new Error(data.error.message);
      }

      setAnswer(data.choices[0].message.content);
    } catch (err) {
      console.error(err);
      setAnswer("Error calling API");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>My First React Bot 🤖</h1>

      <input
        type="text"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask something..."
        style={{ padding: "10px", width: "300px" }}
      />

      <br /><br />

      <button onClick={askAI}>Ask AI</button>

      <p>{answer}</p>
    </div>
  );
}

export default App;