const keywordGroups = {
  empathy_open: ['sorry', 'understand', 'must be difficult', 'that sounds', 'unfortunately'],
  identity_check: ['id', 'identity', 'aadhaar', 'verification', 'verify'],
  number_confirm: ['number', 'mobile number', 'phone number'],
  process_explain: ['process', 'replacement', 'new sim', 'sim will', 'steps'],
  timeline_set: ['minutes', 'hours', 'today', 'activate', 'activation'],
  account_verify: ['account', 'registered number', 'verify', 'identity', 'bill'],
  charge_probe: ['charge', 'bill', 'amount', 'invoice', 'month'],
  resolution_path: ['investigate', 'check', 'escalate', 'complaint', 'ticket'],
  followup_commitment: ['follow up', 'update you', 'timeline', 'within', 'call you'],
  location_probe: ['area', 'location', 'where', 'address', 'when does it happen'],
  service_check: ['calls', 'sms', 'data', 'internet', 'signal'],
  troubleshoot: ['restart', 'network settings', 'airplane mode', 'handset', 'troubleshoot'],
  escalation: ['escalate', 'service request', 'network team', 'complaint', 'ticket'],
};

const normalize = (text) => text.toLowerCase();

export const evaluateProtocol = (protocolItems, conversation) => {
  const userText = normalize(
    conversation
      .filter((item) => item.role === 'user')
      .map((item) => item.content)
      .join(' '),
  );

  return protocolItems.map((item) => {
    const keywords = keywordGroups[item.id] || [];
    const checked = keywords.some((keyword) => userText.includes(keyword));
    return { ...item, checked };
  });
};

export const getProtocolCompletion = (items) => {
  if (!items.length) {
    return 0;
  }

  const completeCount = items.filter((item) => item.checked).length;
  return Math.round((completeCount / items.length) * 100);
};
