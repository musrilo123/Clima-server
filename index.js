const express = require('express');
const axios = require('axios');
const { exec } = require('child_process');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve arquivos estáticos da pasta 'public'
app.use(express.static('public'));

// API de clima: OpenWeatherMap (https://openweathermap.org/api)
// Você precisa criar uma conta gratuita e pegar sua API key
const API_KEY = '63816ef31c3417f85f42542a07ed0fb0'; // substitua pela sua chave

const cities = {
  'sao-paulo': 'São Paulo,BR',
  'damasco': 'Damascus,SY',
  'bangladesh': 'Dhaka,BD'
};

app.get('/clima/:cidade', async (req, res) => {
  const cidade = req.params.cidade.toLowerCase();
  if (!cities[cidade]) {
    return res.status(404).json({ error: 'Cidade não encontrada' });
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cities[cidade]}&appid=${API_KEY}&units=metric&lang=pt_br`;
    const response = await axios.get(url);
    const data = response.data;

    const clima = {
      cidade: data.name,
      temperatura_atual: data.main.temp,
      vento: data.wind.speed,
      maxima: data.main.temp_max,
      minima: data.main.temp_min
    };

    res.json(clima);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar dados do clima' });
  }
});

app.listen(PORT, () => {
  const url = `http://localhost:${PORT}`;
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Abrindo o navegador em: ${url}`);

  // Comandos para abrir navegador conforme SO
  const startCommands = {
    win32: `start ${url}`,
    darwin: `open ${url}`,
    linux: `xdg-open ${url}`
  };

  const cmd = startCommands[process.platform];
  if (cmd) {
    exec(cmd, (err) => {
      if (err) {
        console.log('Não foi possível abrir o navegador automaticamente.');
      }
    });
  } else {
    console.log('Sistema operacional não suportado para abrir navegador automaticamente.');
  }
});