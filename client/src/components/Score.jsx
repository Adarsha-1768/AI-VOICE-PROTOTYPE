import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiBaseUrl } from '../utils/api';
import { clearCurrentSession, getCurrentSession, appendSessionHistory } from '../utils/sessionStorage';
import './Score.css';

const criteria = [
  { key: 'empathy', label: 'Empathy' },
  { key: 'communication', label: 'Communication' },
  { key: 'problem_solving', label: 'Problem Solving' },
  { key: 'customer_service', label: 'Customer Service' },
  { key: 'technical_knowledge', label: 'Technical Knowledge' },
];

const Score = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [scores, setScores] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const currentSession = getCurrentSession();
    if (!currentSession) {
      navigate('/');
      return;
    }

    setSession(currentSession);

    const fetchScores = async () => {
      try {
        const response = await fetch(`${apiBaseUrl}/score`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            transcript: currentSession.transcript,
            scenarioId: currentSession.scenarioId,
            checklist: currentSession.checklist,
          }),
        });

        if (!response.ok) {
          throw new Error('Unable to generate scores right now.');
        }

        const data = await response.json();
        setScores(data.scores);

        appendSessionHistory({
          id: currentSession.id,
          scenarioTitle: currentSession.scenarioTitle,
          completedAt: currentSession.completedAt,
          overall: data.scores.overall,
          protocolCompletion: currentSession.protocolCompletion,
        });
      } catch (requestError) {
        setError(requestError.message || 'Something went wrong while scoring the session.');
      } finally {
        setLoading(false);
      }
    };

    fetchScores();
  }, [navigate]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    if (!session || !scores) {
      return;
    }

    const report = [
      'AI Roleplay Assessment Report',
      `Scenario: ${session.scenarioTitle}`,
      `Completed: ${new Date(session.completedAt).toLocaleString()}`,
      `Protocol completion: ${session.protocolCompletion}%`,
      '',
      ...criteria.map(({ key, label }) => `${label}: ${scores[key]}/10`),
      `Overall: ${scores.overall}/10`,
      '',
      'Feedback:',
      scores.feedback,
      '',
      'Transcript:',
      session.transcript,
    ].join('\n');

    const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${session.scenarioId}-score-report.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleRetry = () => {
    clearCurrentSession();
    navigate('/');
  };

  if (loading) {
    return <div className="score-page loading-state">Calculating scores and building your report...</div>;
  }

  if (error || !scores || !session) {
    return <div className="score-page error-state">{error || 'No score data found.'}</div>;
  }

  return (
    <div className="score-page">
      <section className="score-header panel">
        <div>
          <p className="section-kicker">Score Report</p>
          <h1>{session.scenarioTitle}</h1>
          <p>Completed on {new Date(session.completedAt).toLocaleString()}</p>
        </div>
        <div className="score-actions no-print">
          <button type="button" className="secondary-btn" onClick={handleDownload}>
            Download Report
          </button>
          <button type="button" className="secondary-btn" onClick={handlePrint}>
            Print Report
          </button>
          <button type="button" className="primary-btn" onClick={handleRetry}>
            Try Another Scenario
          </button>
        </div>
      </section>

      <section className="score-layout">
        <div className="panel scores-panel">
          <div className="overall-band">
            <span>Overall Score</span>
            <strong>{scores.overall}/10</strong>
            <small>{session.protocolCompletion}% protocol completed</small>
          </div>
          <div className="scores-grid">
            {criteria.map(({ key, label }) => (
              <article key={key} className="score-card">
                <h2>{label}</h2>
                <div className="score-bar">
                  <div className="score-fill" style={{ width: `${(scores[key] / 10) * 100}%` }} />
                </div>
                <span>{scores[key]}/10</span>
              </article>
            ))}
          </div>
          <div className="feedback-card">
            <h2>Evaluator Feedback</h2>
            <p>{scores.feedback}</p>
          </div>
        </div>

        <aside className="panel summary-panel">
          <h2>Protocol Checklist</h2>
          <div className="checklist-review">
            {session.checklist.map((item) => (
              <div key={item.id} className={`checklist-row ${item.checked ? 'checked' : ''}`}>
                <span>{item.checked ? 'Done' : 'Missed'}</span>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </div>
  );
};

export default Score;
