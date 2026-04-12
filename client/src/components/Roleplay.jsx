import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getScenarioById } from '../data/scenarios';
import { apiBaseUrl } from '../utils/api';
import { evaluateProtocol, getProtocolCompletion } from '../utils/protocol';
import { getSelectedScenarioId, setCurrentSession } from '../utils/sessionStorage';
import './Roleplay.css';

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const buildTranscript = (conversation) =>
  conversation.map((msg) => `${msg.role}: ${msg.content}`).join('\n');

const Roleplay = () => {
  const navigate = useNavigate();
  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);
  const activeRequestRef = useRef(false);
  const selectedScenario = useMemo(
    () => getScenarioById(getSelectedScenarioId()),
    [],
  );

  const [conversation, setConversation] = useState([]);
  const [transcript, setTranscript] = useState('');
  const [timer, setTimer] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [isLoadingReply, setIsLoadingReply] = useState(false);
  const [error, setError] = useState('');

  const checklist = useMemo(
    () => evaluateProtocol(selectedScenario.protocol, conversation),
    [selectedScenario.protocol, conversation],
  );
  const protocolCompletion = getProtocolCompletion(checklist);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((current) => current + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const startConversation = async () => {
      setIsLoadingReply(true);
      try {
        const response = await fetch(`${apiBaseUrl}/ai`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: null, history: [], scenarioId: selectedScenario.id }),
        });

        if (!response.ok) {
          throw new Error('Unable to start the roleplay.');
        }

        const data = await response.json();
        const aiMessage = { role: 'assistant', content: data.response };
        setConversation([aiMessage]);
        speakText(data.response);
      } catch (requestError) {
        setError(requestError.message || 'Unable to start roleplay.');
      } finally {
        setIsLoadingReply(false);
      }
    };

    startConversation();

    return () => {
      recognitionRef.current?.stop();
      synthRef.current.cancel();
    };
  }, [selectedScenario.id]);

  const speakText = (text) => {
    synthRef.current.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    synthRef.current.speak(utterance);
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
  };

  const handleUserMessage = async (message) => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage || activeRequestRef.current) {
      return;
    }

    setError('');
    activeRequestRef.current = true;
    const nextConversation = [...conversation, { role: 'user', content: trimmedMessage }];
    setConversation(nextConversation);
    setTranscript(trimmedMessage);
    setIsLoadingReply(true);

    try {
      const response = await fetch(`${apiBaseUrl}/ai`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmedMessage,
          history: nextConversation,
          scenarioId: selectedScenario.id,
        }),
      });

      if (!response.ok) {
        throw new Error('The AI customer did not respond.');
      }

      const data = await response.json();
      const aiMessage = { role: 'assistant', content: data.response };
      setConversation([...nextConversation, aiMessage]);
      speakText(data.response);
    } catch (requestError) {
      setError(requestError.message || 'Something went wrong while sending your response.');
    } finally {
      activeRequestRef.current = false;
      setIsLoadingReply(false);
    }
  };

  const startListening = () => {
    if (isLoadingReply) {
      return;
    }

    if (!recognitionRef.current) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) {
        setError('Speech recognition is not available in this browser.');
        return;
      }

      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-IN';
      recognitionRef.current.maxAlternatives = 1;

      recognitionRef.current.onresult = (event) => {
        const speechResult = event.results[0][0].transcript;
        handleUserMessage(speechResult);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event) => {
        setError(event.error === 'not-allowed' ? 'Microphone permission is required.' : 'Voice capture failed.');
        setIsListening(false);
      };
    }

    setError('');
    setIsListening(true);
    recognitionRef.current.start();
  };

  const endRoleplay = () => {
    const session = {
      id: `${selectedScenario.id}-${Date.now()}`,
      scenarioId: selectedScenario.id,
      scenarioTitle: selectedScenario.title,
      completedAt: new Date().toISOString(),
      timer,
      transcript: buildTranscript(conversation),
      checklist,
      protocolCompletion,
      conversation,
    };

    setCurrentSession(session);
    navigate('/score');
  };

  return (
    <div className="roleplay-page">
      <section className="roleplay-topbar panel">
        <div>
          <p className="section-kicker">Active Scenario</p>
          <h1>{selectedScenario.title}</h1>
          <p>{selectedScenario.summary}</p>
        </div>
        <div className="session-stats">
          <div>
            <span>Timer</span>
            <strong>{formatTime(timer)}</strong>
          </div>
          <div>
            <span>Protocol</span>
            <strong>{protocolCompletion}%</strong>
          </div>
        </div>
      </section>

      <section className="roleplay-layout">
        <div className="panel conversation-panel">
          <div className="panel-heading compact">
            <div>
              <p className="section-kicker">Conversation</p>
              <h2>Rahul stays in character</h2>
            </div>
            {isLoadingReply && <span className="status-pill">Rahul is responding...</span>}
          </div>
          <div className="conversation-feed">
            {conversation.map((msg, index) => (
              <div key={`${msg.role}-${index}`} className={`message ${msg.role}`}>
                <span className="speaker-name">{msg.role === 'user' ? 'You' : selectedScenario.customerName}</span>
                <p>{msg.content}</p>
              </div>
            ))}
          </div>
          <div className="transcript-panel">
            <span>Latest voice capture</span>
            <p>{transcript || 'Use the microphone to answer Rahul.'}</p>
          </div>
          <div className="controls">
            <button
              type="button"
              className={`mic-btn ${isListening ? 'listening' : ''}`}
              onMouseDown={startListening}
              onMouseUp={stopListening}
              onMouseLeave={stopListening}
              onTouchStart={startListening}
              onTouchEnd={stopListening}
            >
              {isListening ? 'Listening...' : 'Hold to Speak'}
            </button>
            <button type="button" className="end-btn" onClick={endRoleplay}>
              End Session
            </button>
          </div>
          {error && <p className="error-text">{error}</p>}
        </div>

        <aside className="panel checklist-panel">
          <div className="panel-heading compact">
            <div>
              <p className="section-kicker">Protocol Checklist</p>
              <h2>Auto-check as the executive speaks</h2>
            </div>
          </div>
          <div className="checklist-list">
            {checklist.map((item) => (
              <div key={item.id} className={`checklist-item ${item.checked ? 'checked' : ''}`}>
                <span className="checkmark">{item.checked ? 'Yes' : 'No'}</span>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </div>
  );
};

export default Roleplay;
