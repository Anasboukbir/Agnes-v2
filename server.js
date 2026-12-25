
export default async function handler(req, res) {
  const VERIFY_TOKEN = process.env.VERIFY_TOKEN || "agnes123";
  const TOKEN = process.env.WHATSAPP_TOKEN || process.env.ACCESS_TOKEN || process.env.WHATSAPP_ACCESS_TOKEN;
  const PHONE_ID = process.env.PHONE_NUMBER_ID;

  if (req.method === "GET") {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];
    if (mode === "subscribe" && token === VERIFY_TOKEN) return res.status(200).send(challenge);
    return res.status(403).send("Forbidden");
  }

  if (req.method !== "POST") return res.status(405).send("Method not allowed");

  try {
    const msg = req.body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
    if (!msg || msg.type !== "text") return res.status(200).send("OK");

    const from = msg.from;
    const text = msg.text.body;

    let reply = "Salam! Ana Agnes V2, kifach n9dar n3awnek?";

    try {
      const ai = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          messages: [
            {
              role: "system",
              content: "Nti Agnes V2, assistante dyal wahed lhanout f Prague. Jawbi b Darija maghribiya b horof latiniya, b tari9a friendly w qssira (1-3 jomal). Ila sawwlek 3la taman wla produit w ma3ndekch lma3louma, goli ghadi ntsa9ssa w nrje3 lik, matkhtare3ch atmina. Ila bgha ycommandi, sawwlih 3la lproduit, lquant
