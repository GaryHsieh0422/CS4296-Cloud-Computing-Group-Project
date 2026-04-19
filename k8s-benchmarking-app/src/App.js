import React, { useState } from 'react';
import './App.css';

function App() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("System Idle");

  // This function simulates a heavy CPU load
  const triggerCpuLoad = () => {
    setLoading(true);
    setStatus("Calculating Primes (Generating CPU Load)...");
    
    // We use a Timeout to allow the UI to update before the blocking loop starts
    setTimeout(() => {
      const startTime = performance.now();
      
      // Intensive mathematical operation
      let primes = [];
      for (let i = 2; i < 10000000; i++) {
        let isPrime = true;
        for (let j = 2; j <= Math.sqrt(i); j++) {
          if (i % j === 0) { isPrime = false; break; }
        }
        if (isPrime) primes.push(i);
      }
      
      const endTime = performance.now();
      setLoading(false);
      setStatus(`Task Complete in ${((endTime - startTime) / 1000).toFixed(2)}s! Found ${primes.length} primes.`);
    }, 100);
  };

  return (
    <div className="App" style={{ padding: '50px', fontFamily: 'sans-serif' }}>
      <h1>K8s Autoscaling Benchmarker</h1>
      <div style={{ margin: '20px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
        <h3>Status: {status}</h3>
        <button 
          onClick={triggerCpuLoad} 
          disabled={loading}
          style={{
            padding: '15px 30px',
            fontSize: '16px',
            backgroundColor: loading ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          {loading ? "Processing..." : "Trigger Manual Load"}
        </button>
      </div>
      <p>This button triggers a blocking JavaScript loop to spike CPU usage.</p>
    </div>
  );
}

export default App;