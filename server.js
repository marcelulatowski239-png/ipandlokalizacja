const express = require('express');
const fs = require('fs');
const app = express();
app.use(express.json());

// Obsługa logowania danych
app.post('/log-data', (req, res) => {
    const { lat, lon, acc } = req.body;
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    
    // Formatowanie linii do notatnika
    const logEntry = `[${new Date().toLocaleString()}] IP: ${ip} | GPS: ${lat}, ${lon} | Dokładność: ${acc}m\n`;
    
    // Zapis do pliku wyniki.txt (dopisuje na końcu)
    fs.appendFileSync('wyniki.txt', logEntry);
    
    console.log("ZAPISANO NOWE TRAFIENIE:", logEntry);
    res.sendStatus(200);
});

// Serwowanie pliku index.html
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.listen(3000, () => console.log('Serwer działa na porcie 3000...'));