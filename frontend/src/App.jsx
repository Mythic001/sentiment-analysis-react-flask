import { useState } from 'react';

function App() {
  const [showSentimentPage, setShowSentimentPage] = useState(false);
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
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) throw new Error("Backend error");
      const data = await response.json();
      setSentiment(data.sentiment);
    } catch (error) {
      setError('Error connecting to backend.');
    } finally {
      setLoading(false);
    }
  };

  const getEmoji = () => {
    if (sentiment.toLowerCase() === 'positive') return '😊';
    if (sentiment.toLowerCase() === 'negative') return '😢';
    
  };

  // Intro Page
  if (!showSentimentPage) {
    return (
      <div style={{
        height: '100vh',
        width: '100vw',
        background: 'linear-gradient(to bottom right, #4b0082, #8a2be2)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        textAlign: 'center',
        padding: '20px',
      }}>
        <h1 style={{ marginBottom: '20px' }}>🧠 Welcome to Sentiment Analyzer</h1>
  
        {/* Info Box */}
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.15)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '12px',
          padding: '20px',
          maxWidth: '600px',
          width: '90%',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
          fontSize: '1rem',
          lineHeight: '1.5',
          marginBottom: '30px',
        }}>
          <p>
            This app uses <strong>machine learning</strong> to analyze the emotional tone behind your text. 
            Whether it's a review, comment, or random sentence — it detects if your input is <strong>positive</strong> 😊, 
            <strong>negative</strong> 😢.
          </p>
        </div>
  
        {/* Start Button */}
        <button
          onClick={() => setShowSentimentPage(true)}
          style={{
            padding: '12px 24px',
            fontSize: '1.2rem',
            borderRadius: '10px',
            border: 'none',
            cursor: 'pointer',
            backgroundColor: 'white',
            color: '#4b0082',
            transition: 'all 0.2s ease-in-out',
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1.0)'}
        >
          Start Sentiment Analysis
        </button>
      </div>
    );
  }

  // Main Sentiment Page
  const backgroundStyle = {
    backgroundImage: "url('/article.png')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    height: '90vh',
    width: '100vw',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  const cardStyle = {
    backgroundColor: 'rgba(12, 4, 87, 0.6)',
    padding: '30px',
   
    color: 'white',
    maxheight: '766px',
    maxWidth: '1366px',
    height:'90vh',
    width: '100vw',
    textAlign: 'center',
  };

  return (
    <div style={backgroundStyle}>
      <div style={cardStyle}>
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
        {sentiment && !loading && (
          <p style={{ fontSize: '1.5rem' }}>
            <strong>Sentiment:</strong> {sentiment} {getEmoji()}
          </p>
        )}
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>
    </div>
  );
}

export default App;