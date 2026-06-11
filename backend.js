export default function GameChat() {
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState([]);

  async function sendAction() {
    const res = await fetch("/api/play", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: message,
      }),
    });

    const data = await res.json();

    setHistory([...history, data.result]);
    setMessage("");
  }

  return (
    <div>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendAction}>
        Play
      </button>

      {history.map((item, index) => (
        <div key={index}>{item}</div>
      ))}
    </div>
  );
}