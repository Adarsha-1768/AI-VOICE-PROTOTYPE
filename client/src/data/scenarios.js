export const scenarios = [
  {
    id: 'sim-replacement',
    title: 'Stolen SIM Replacement',
    customerName: 'Rahul Mehta',
    summary: 'A frustrated customer needs an urgent SIM replacement after his phone was stolen this morning.',
    briefing:
      'Rahul Mehta, mid-30s, walks into a ConnectIndia Telecom store after his phone was stolen on the way to work. He wants his old number back quickly and expects clear guidance.',
    goals: [
      'Acknowledge the theft and calm the customer down.',
      'Verify identity and explain the SIM replacement steps.',
      'Set expectations on timing, documents, and number restoration.',
    ],
    protocol: [
      { id: 'empathy_open', label: 'Show empathy and acknowledge the incident' },
      { id: 'identity_check', label: 'Ask for ID or verification details' },
      { id: 'number_confirm', label: 'Confirm the affected mobile number' },
      { id: 'process_explain', label: 'Explain the replacement process clearly' },
      { id: 'timeline_set', label: 'Set expectations on activation time' },
    ],
  },
  {
    id: 'billing-dispute',
    title: 'Unexpected Billing Charge',
    customerName: 'Rahul Mehta',
    summary: 'The customer is upset about an unexplained postpaid charge and wants an immediate answer.',
    briefing:
      "Rahul has noticed a sharp increase in this month's bill and believes he was charged unfairly. He wants the issue explained and next steps confirmed before he leaves.",
    goals: [
      'Stay calm while handling frustration.',
      'Collect account and charge details before making promises.',
      'Explain what can be checked now versus escalated.',
    ],
    protocol: [
      { id: 'empathy_open', label: 'Acknowledge the billing frustration' },
      { id: 'account_verify', label: 'Verify account identity' },
      { id: 'charge_probe', label: 'Ask about the disputed charge or bill period' },
      { id: 'resolution_path', label: 'Explain investigation or escalation steps' },
      { id: 'followup_commitment', label: 'Confirm timeline or follow-up commitment' },
    ],
  },
  {
    id: 'network-issue',
    title: 'Network Coverage Complaint',
    customerName: 'Rahul Mehta',
    summary: 'The customer says data coverage has been poor for days and is threatening to switch providers.',
    briefing:
      'Rahul depends on mobile data for work, but calls are dropping and speeds are weak in his neighborhood. He is losing patience and expects a practical solution.',
    goals: [
      'Listen carefully and avoid being defensive.',
      'Pin down where and when the network issue happens.',
      'Offer realistic troubleshooting and escalation steps.',
    ],
    protocol: [
      { id: 'empathy_open', label: 'Recognize the inconvenience clearly' },
      { id: 'location_probe', label: 'Ask where and when the issue occurs' },
      { id: 'service_check', label: 'Ask about call, SMS, or data symptoms' },
      { id: 'troubleshoot', label: 'Offer troubleshooting or network checks' },
      { id: 'escalation', label: 'Explain escalation or service request next steps' },
    ],
  },
];

export const getScenarioById = (scenarioId) =>
  scenarios.find((scenario) => scenario.id === scenarioId) || scenarios[0];
