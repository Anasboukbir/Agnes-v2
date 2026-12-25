const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

const VERIFY_TOKEN = process.env.VERIFY_TOKEN || "agnes123";
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
const PHONE_NUMBER_ID = process.env.PHONE_NUMBER_ID || "1052227253004566";
const VERSION = "v22.0";
const PORT = process.env.PORT || 3000;

app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

app.post('/webhook', async (req, res) => {
  res.sendStatus(200);
  try {
    const entry = req.body.entry?.[0];
    const change = entry?.changes?.[0];
    const value = change?.value;
    const msg = value?.messages?.[0];
    if (!msg) return;
    const from = msg.from;
    const text = msg.text?.body?.toLowerCase() || "";
    let reply = "Salam! Ana Agnes 🤖 Ach n3awnk?";
    if (text.includes("salam") || text.includes("hi") || text.includes("hello")) {
      reply = "Salam! Labas? Ana Agnes V2. Bghiti n3awnk f commande wla chi haja khra?";
    } else if (text.includes("commande") || text.includes("order")) {
      reply = "Wakha! Chno hiya l'commande dyalek? Sift liya smiya o l'article.";
    } else if (text.includes("prix") || text.includes("price") || text.includes("taman")) {
      reply = "Sift liya smiya dyal l'produit o n3tik taman dyalo.";
    }

    console.log("Incoming:", from, text);
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const r = await axios.post(
          `https://graph.facebook.com/${VERSION}/${PHONE_NUMBER_ID}/messages`,
          { messaging_product: "whatsapp", to: from, type: "text", text: { body: reply } },
          { headers: { Authorization: `Bearer ${WHATSAPP_TOKEN}` }, timeout: 10000 }
        );
        console.log("Reply sent:", JSON.stringify(r.data));
        break;
     
