import dotenv from 'dotenv';
import express from 'express';
import WebSocket from 'ws';
import http from 'http';
import { randomUUID } from 'crypto';

dotenv.config();

const app = express();
const server = http.createServer(app);
export const wss = new WebSocket.Server({ server, path: '/ws' });

app.use(express.static('public'));

export const users = new Map();
export const chatMessages: WSS2CChatMessage[] = [];

const sentMessageBroadcast = (from: WebSocket, message: WSMessage, self: boolean = true) => {
  wss.clients.forEach(client => {
    if ((self || client !== from) && client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  });
};
export function sendWelcomeMessage(ws: WebSocket, user: WSUser) {
  const welcomeMessage: WSS2CUserWelcomeMessage = {
    type: 's2c-welcome',
    user: user,
    users: Array.from(users.values()),
    messages: chatMessages.slice(0, 10)
  };
  ws.send(JSON.stringify(welcomeMessage));
}
export function processIncomingChatMessage(ws: WebSocket, user: WSUser, message: WSC2SChatMessage) {
  if (message?.user && message.user.name !== user.name) {
    user.name = message.user.name; // Update user name if provided
    sentMessageBroadcast(ws, {
      type: 's2c-user-update',
      user: user
    });
  }
  const s2cChatMessage: WSS2CChatMessage = {
    type: 's2c-chat',
    user: {
      id: user.id,
      name: user.name
    },
    content: message.content
  };
  chatMessages.push(s2cChatMessage);
  sentMessageBroadcast(ws, s2cChatMessage);
}


wss.on('connection', (ws) => {
  console.log('New WebSocket connection');

  const userId = randomUUID();
  const user: WSUser = {
    id: userId,
    name: `anonymous` + userId.substring(0, 8)
  };
  users.set(ws, user);

  sendWelcomeMessage(ws, user);
  const userConnectedMessage: WSS2CUserConnected = {
    type: 's2c-user-connected',
    user: user
  };
  sentMessageBroadcast(ws, userConnectedMessage);

  ws.on('message', (rawMessage) => {
    let message: WSMessage;
    try {
      message = JSON.parse(String(rawMessage));
      message.id = randomUUID(); // Assign a unique ID to the message
      if (message.type === 'c2s-chat') {
        console.log(`Chat message from ${user.name} (${user.id}): ${message.content}`);
        processIncomingChatMessage(ws, user, message as WSC2SChatMessage);
      }else {
        console.log(`Received message: ${message.type}`);
      }
    } catch (error) {
      console.error(`Received raw message: ${rawMessage}`);
      console.error(`Failed to parse message: ${error}`);
    }
  });

  ws.on('close', () => {
    console.log('WebSocket connection closed');
    users.delete(ws);
    const userDisconnectedMessage: WSS2CUserDisconnected = {
      type: 's2c-user-disconnected',
      user: user
    };
    sentMessageBroadcast(ws, userDisconnectedMessage);
  });

  ws.on('error', (error) => {
    console.error(`WebSocket error: ${error}`);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
