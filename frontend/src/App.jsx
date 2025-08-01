import { useState } from 'react';
import "./App.css"

function App() {
  const [text, setText] = useState('');
  const [sentiment, setSentiment] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) throw new Error("Backend error");

      const data = await response.json();
      setSentiment(data.sentiment);
    } catch (err) {
      setError('Error connecting to backend.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: '50px auto', textAlign: 'center' }}>
      <h2>🧠 Sentiment Analyzer</h2>
      <textarea
        rows="5"
        cols="60"
        placeholder="Type something here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <br /><br />
      <button onClick={handleAnalyze}>Analyze Sentiment</button>

      {loading && <p>Analyzing...</p>}
      {sentiment && !loading && <p><strong>Sentiment:</strong> {sentiment}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

export default App;
