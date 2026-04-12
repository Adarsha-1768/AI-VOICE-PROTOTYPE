const SELECTED_SCENARIO_KEY = 'app-ai:selectedScenario';
const CURRENT_SESSION_KEY = 'app-ai:currentSession';
const SESSION_HISTORY_KEY = 'app-ai:sessionHistory';

export const getSelectedScenarioId = () => localStorage.getItem(SELECTED_SCENARIO_KEY);

export const setSelectedScenarioId = (scenarioId) => {
  localStorage.setItem(SELECTED_SCENARIO_KEY, scenarioId);
};

export const getCurrentSession = () => {
  const raw = localStorage.getItem(CURRENT_SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
};

export const setCurrentSession = (session) => {
  localStorage.setItem(CURRENT_SESSION_KEY, JSON.stringify(session));
};

export const clearCurrentSession = () => {
  localStorage.removeItem(CURRENT_SESSION_KEY);
};

export const getSessionHistory = () => {
  const raw = localStorage.getItem(SESSION_HISTORY_KEY);
  return raw ? JSON.parse(raw) : [];
};

export const appendSessionHistory = (sessionSummary) => {
  const history = getSessionHistory();
  const nextHistory = [sessionSummary, ...history.filter((item) => item.id !== sessionSummary.id)].slice(0, 10);
  localStorage.setItem(SESSION_HISTORY_KEY, JSON.stringify(nextHistory));
};
