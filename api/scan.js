export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { cibo, condimento, eta } = req.body;
    const anno = new Date().getFullYear() - parseInt(eta);

    const prompt = `Sei un'intelligenza artificiale specializzata in analisi gastronomico-psicologica.

Dati utente:
- Cibo preferito: ${cibo}
- Condimento/topping: ${condimento}
- Età: ${eta} anni (nato/a nel ${anno})

Produci esattamente 15 commenti. In 1-2 punti fai un collegamento preciso all'anno ${anno}. Stile: italiano, tagliente, ironico, mai banale.

Rispondi SOLO con JSON valido. Zero testo prima o dopo. Zero backtick.
{"food":"${cibo} con ${condimento}","comments":["c1","c2","c3","c4","c5","c6","c7","c8","c9","c10","c11","c12","c13","c14","c15"]}

I 15 commenti nell'ordine:
1. Cosa stai cercando davvero in questo cibo oltre la fame
2. Curiosità storica sorprendente su ${cibo} o ${condimento}
3. Statistica poco nota su ${cibo}
4. Cosa dice di te la combinazione ${cibo} + ${condimento} psicologicamente
5. Effetto sul corpo — tono tra serio e ironico
6. Oroscopo alimentare kitsch — collegalo all'anno ${anno}
7. Diagnosi gastronomica inventata con nome latino
8. Cosa direbbe tua nonna
9. Cosa direbbe un nutrizionista troppo sincero
10. Cosa direbbe uno chef stellato — snob e poetico
11. Analisi del carattere basata su questa scelta
12. Curiosità geografica su ${cibo}
13. Domanda o affermazione filosofica ispirata a ${cibo}
14. Insulto elegante e ironico a chi sceglie ${cibo} con ${condimento}
15. Frase brevissima da caption Instagram — originale, non ovvia`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-opus-4-5',
        max_tokens: 2000,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
