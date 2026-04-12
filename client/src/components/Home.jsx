import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getScenarioById, scenarios } from '../data/scenarios';
import { getSelectedScenarioId, getSessionHistory, setSelectedScenarioId } from '../utils/sessionStorage';
import './Home.css';

const formatAttemptDate = (value) => {
  if (!value) {
    return 'Unknown date';
  }

  return new Date(value).toLocaleString([], {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
};

const Home = () => {
  const navigate = useNavigate();
  const [selectedScenarioId, setScenario] = useState(getSelectedScenarioId() || scenarios[0].id);
  const history = useMemo(() => getSessionHistory(), []);
  const selectedScenario = getScenarioById(selectedScenarioId);

  const handleScenarioChange = (scenarioId) => {
    setScenario(scenarioId);
    setSelectedScenarioId(scenarioId);
  };

  const startRoleplay = () => {
    setSelectedScenarioId(selectedScenarioId);
    navigate('/roleplay');
  };

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">Voice Prototype By Adarsha</p>
          <h1>Train frontline telecom conversations with live AI roleplay.</h1>
          <p className="hero-text">
            Three screens are wired end to end: pick a scenario, run the conversation with voice input,
            and review strict scoring with a printable report and saved session history.
          </p>
        </div>
        <div className="hero-scorecard">
          <h2>Prototype targets</h2>
          <ul>
            <li><span>Working prototype</span><strong>30%</strong></li>
            <li><span>Mobile compatibility</span><strong>15%</strong></li>
            <li><span>Code quality</span><strong>20%</strong></li>
            <li><span>AI prompt design</span><strong>15%</strong></li>
            <li><span>UI/UX polish</span><strong>10%</strong></li>
          </ul>
        </div>
      </section>

      <section className="home-grid">
        <article className="panel briefing-card">
          <div className="panel-heading">
            <p className="section-kicker">Scenarios</p>
            <h2>Select a customer situation</h2>
          </div>
          <div className="scenario-grid">
            {scenarios.map((scenario) => (
              <button
                key={scenario.id}
                type="button"
                className={`scenario-card ${scenario.id === selectedScenarioId ? 'active' : ''}`}
                onClick={() => handleScenarioChange(scenario.id)}
              >
                <span className="scenario-title">{scenario.title}</span>
                <span className="scenario-summary">{scenario.summary}</span>
              </button>
            ))}
          </div>
          <div className="scenario-detail">
            <h3>{selectedScenario.title}</h3>
            <p>{selectedScenario.briefing}</p>
            <ul>
              {selectedScenario.goals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
          </div>
          <button className="start-btn" onClick={startRoleplay}>
            Start Roleplay
          </button>
        </article>

        <aside className="panel history-card">
          <div className="panel-heading">
            <p className="section-kicker">Session History</p>
            <h2>Past attempts</h2>
          </div>
          {history.length === 0 ? (
            <p className="empty-state">No attempts yet. Finish a roleplay and your latest score will appear here.</p>
          ) : (
            <div className="history-list">
              {history.map((session) => (
                <article key={session.id} className="history-item">
                  <div>
                    <strong>{session.scenarioTitle}</strong>
                    <p>{formatAttemptDate(session.completedAt)}</p>
                  </div>
                  <div className="history-metrics">
                    <span>{session.overall}/10</span>
                    <small>{session.protocolCompletion}% protocol</small>
                  </div>
                </article>
              ))}
            </div>
          )}
        </aside>
      </section>
    </div>
  );
};

export default Home;
