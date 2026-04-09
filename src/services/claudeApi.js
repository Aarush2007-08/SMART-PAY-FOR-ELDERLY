// Mocks sending the transcript to Claude and getting a structured intent back
export const analyzeIntent = async (transcript, language, userName, balance) => {
  // Try using real API if key defined in env
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  
  if (apiKey) {
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true'
        },
        body: JSON.stringify({
          model: 'claude-3-5-sonnet-20241022',
          max_tokens: 1024,
          system: `You are VoicePay, an AI assistant for elderly users in India. 
Current language: ${language.name}.
User details: Name: ${userName}, Balance: ₹${balance}.
Instructions: Parse the user's spoken intent from the transcript.
Return ONLY valid JSON with this exact structure, nothing else:
{
  "intent": "pay_bill" | "send_money" | "check_balance" | "unknown",
  "biller": "Biller Name or null",
  "amount": "Number or null",
  "confirmation_prompt_in_language": "A simple sentence confirming what they want to do in ${language.name}",
  "next_action": "route_to_payment" | "route_to_home"
}
Keep language very simple and jargon-free.`,
          messages: [
            { role: 'user', content: transcript }
          ]
        })
      });
      
      const data = await response.json();
      if (data && data.content && data.content[0] && data.content[0].text) {
        return JSON.parse(data.content[0].text);
      }
    } catch (err) {
      console.error("Claude API error, falling back to mock:", err);
    }
  }
  
  // MOCK Fallback for no API key or CORS
  console.log("Using Mock Intent parsing for:", transcript);
  
  const t = transcript.toLowerCase();
  
  if (t.includes('bill') || t.includes('electricity') || t.includes('pay')) {
    return {
      intent: 'pay_bill',
      biller: 'Electricity Board',
      amount: 1250,
      confirmation_prompt_in_language: language.code === 'en-IN' ? 'Do you want to pay your Electricity bill of 1250 rupees?' : 'क्या आप 1250 रुपये का बिजली बिल देना चाहते हैं?', // simple mixed mock
      next_action: 'route_to_payment'
    };
  }
  
  if (t.includes('balance') || t.includes('how much')) {
     return {
        intent: 'check_balance',
        biller: null,
        amount: null,
        confirmation_prompt_in_language: language.code === 'en-IN' ? `Your account balance is ${balance} rupees.` : `आपका अकाउंट बैलेंस ${balance} रुपये है।`,
        next_action: 'route_to_home'
     };
  }

  return {
    intent: 'unknown',
    biller: null,
    amount: null,
    confirmation_prompt_in_language: language.code === 'en-IN' ? "I'm sorry, I didn't catch that. Could you repeat?" : "मुझे समझ नहीं आया, क्या आप दोहरा सकते हैं?",
    next_action: null
  };
};
