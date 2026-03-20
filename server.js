const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());

// Obsługa odbierania danych lokalizacji
app.post('/log-data', (req, res) => {
    const { lat, lon, acc } = req.body;
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    
    // To wyświetli się w zakładce LOGS na stronie Render
    console.log("------------------------------------------");
    console.log(`NOWE TRAFIENIE!`);
    console.log(`Data: ${new Date().toLocaleString()}`);
    console.log(`IP: ${ip}`);
    console.log(`GPS: https://www.google.com/maps?q=${lat},${lon}`);
    console.log(`Dokładność: ${acc} metrów`);
    console.log("------------------------------------------");
    
    res.sendStatus(200);
});

// Serwowanie strony głównej (Twojego index.html)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Ustawienie portu pod hosting (Render wymaga process.env.PORT)
const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
    console.log(`Serwer działa na porcie ${PORT}`);
});
