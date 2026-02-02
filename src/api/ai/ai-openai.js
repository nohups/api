const axios = require('axios');
const Groq = require('groq-sdk');
require('dotenv').config(); // Pastikan library dotenv sudah terinstall

module.exports = function(app) {
  // Mengambil string dari .env dan mengubahnya kembali menjadi array
  const apiKeys = process.env.GROQ_KEYS ? process.env.GROQ_KEYS.split(',') : [];
  
  // Pilih key secara random
  let apikey = apiKeys[Math.floor(Math.random() * apiKeys.length)];

  const client = new Groq({
    apiKey: apikey,
  });

async function groq(teks, prompt = `sekarang kamu adalah ai yang siap membantu & menjawab pertanyaan dan selalu gunakan bahasa Indonesia saat menjawab`) {
try {
  const chatCompletion = await client.chat.completions
    .create({
      messages: [
        { role: 'system', content: prompt },
        { role: 'user', content: teks }
      ],
      model: 'llama3-8b-8192',
    })
    .catch(async (err) => {
      if (err instanceof Groq.APIError) {
        console.log(err.status);
        console.log(err.name);
        console.log(err.headers);
      } else {
        throw err;
      }
    })
    
    return chatCompletion.choices[0].message.content
  
  } catch (e) {
  console.log(e)
  }
}

app.get('/ai/openai', async (req, res) => {
        try {
            const { text } = req.query;
            if (!text) {
                return res.status(400).json({ status: false, error: 'Text is required' });
            }
            const result = await groq(text);
            res.status(200).json({
                status: true,
                result: result
            });
        } catch (error) {
            res.status(500).json({ status: false, error: error.message });
        }
    });
    
}
