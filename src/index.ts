import dotenv from 'dotenv';
import express from 'express';
import WebSocket from 'ws';
import http from 'http';

dotenv.config();

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server, path: '/ws' });

app.use(express.static('public'));

wss.on('connection', (ws) => {
  console.log('New WebSocket connection');

  ws.on('message', (message) => {
    console.log(`Received message: ${message}`);

    ws.send(`Echo: ${message}`);
    wss.clients.forEach(client => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(`Someone said: ${message}`);
      }
    });

  });
  ws.on('close', () => {
    console.log('WebSocket connection closed');
  });

  setTimeout(() => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send("Hello from Server!");
      console.log("Sent test message: Hello from Server!");
    } else {
      console.log(`WebSocket not ready. State: ${ws.readyState}`);
    }
  }, 2000);
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
