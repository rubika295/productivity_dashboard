import { useState, useEffect } from 'react';

const Timer = () => {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [quote, setQuote] = useState('');

  const motivationalQuotes = [
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "The way to get started is to quit talking and begin doing.",
    "Don't be afraid to give up the good to go for the great.",
    "Innovation distinguishes between a leader and a follower.",
    "The future belongs to those who believe in the beauty of their dreams.",
    "It is during our darkest moments that we must focus to see the light.",
    "Success is not how high you have climbed, but how you make a positive difference to the world.",
    "The only impossible journey is the one you never begin."
  ];

  // Get random quote on component mount
  useEffect(() => {
    const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
    setQuote(randomQuote);
  }, []);

  // Timer logic
  useEffect(() => {
    let interval = null;
    
    if (isActive) {
      interval = setInterval(() => {
        if (seconds > 0) {
          setSeconds(seconds - 1);
        } else if (minutes > 0) {
          setMinutes(minutes - 1);
          setSeconds(59);
        } else {
          // Timer finished
          setIsActive(false);
          if (isBreak) {
            // Break finished, start work session
            setMinutes(25);
            setIsBreak(false);
            alert('Break time over! Ready to work?');
          } else {
            // Work session finished, start break
            setMinutes(5);
            setIsBreak(true);
            alert('Great work! Time for a 5-minute break!');
          }
          setSeconds(0);
          
          // Get new quote
          const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
          setQuote(randomQuote);
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, minutes, seconds, isBreak]);

  const startTimer = () => {
    setIsActive(true);
  };

  const pauseTimer = () => {
    setIsActive(false);
  };

  const resetTimer = () => {
    setIsActive(false);
    setMinutes(isBreak ? 5 : 25);
    setSeconds(0);
  };

  const formatTime = (mins, secs) => {
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="dashboard-card">
      <h3>⏰ Focus Timer</h3>
      <p>{isBreak ? 'Break Time' : 'Focus Time'} - Pomodoro Technique</p>
      
      <div style={{ textAlign: 'center', margin: '20px 0' }}>
        <div style={{ 
          fontSize: '48px', 
          fontWeight: 'bold', 
          color: isBreak ? '#2ed573' : '#007bff',
          marginBottom: '20px'
        }}>
          {formatTime(minutes, seconds)}
        </div>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button 
            onClick={startTimer}
            disabled={isActive}
            style={{ 
              width: 'auto', 
              padding: '8px 16px',
              backgroundColor: isActive ? '#ccc' : '#2ed573'
            }}
          >
            Start
          </button>
          
          <button 
            onClick={pauseTimer}
            disabled={!isActive}
            style={{ 
              width: 'auto', 
              padding: '8px 16px',
              backgroundColor: !isActive ? '#ccc' : '#ffa502'
            }}
          >
            Pause
          </button>
          
          <button 
            onClick={resetTimer}
            style={{ 
              width: 'auto', 
              padding: '8px 16px',
              backgroundColor: '#ff4757'
            }}
          >
            Reset
          </button>
        </div>
      </div>

      <div style={{
        background: '#f8f9fa',
        padding: '15px',
        borderRadius: '5px',
        marginTop: '15px',
        borderLeft: '4px solid #007bff'
      }}>
        <h4 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>💡 Motivation</h4>
        <p style={{ 
          margin: 0, 
          fontSize: '13px', 
          fontStyle: 'italic',
          lineHeight: '1.4'
        }}>
          "{quote}"
        </p>
      </div>

      <div style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
        <p><strong>How it works:</strong></p>
        <p>• Work for 25 minutes</p>
        <p>• Take a 5-minute break</p>
        <p>• Repeat for better focus!</p>
      </div>
    </div>
  );
};

export default Timer;