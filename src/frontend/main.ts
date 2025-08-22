console.log("Client script.");
const currentHost = window.location.host;
console.log(`Current Host: ${currentHost}`);

const ws = new WebSocket(`ws://${currentHost}/ws`);

ws.onopen = () => {
  console.log("WebSocket connection established");
};

ws.onmessage = (event) => {
  console.log(`Received message: ${event.data}`);
};

ws.onerror = (error) => {
  console.error(`WebSocket error: ${error}`);
};

ws.onclose = () => {
  console.log("WebSocket connection closed");
};

setTimeout(() => {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send("Hello from client!");
    console.log("Sent test message: Hello from client!");
  } else {
    console.log(`WebSocket not ready. State: ${ws.readyState}`);
  }
}, 2000);