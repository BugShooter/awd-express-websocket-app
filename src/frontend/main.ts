const log = (...args: any[]) => {
    console.log(...args);
};
const debug = (...args: any[]) => {
    console.debug(...args);
};

log("Client script.");
const currentHost = window.location.host;
log(`Current Host: ${currentHost}`);

const messagesContainer = document.getElementById("messages") as HTMLDivElement;
const usersContainer = document.getElementById("users") as HTMLDivElement;
const roomContainer = document.getElementById("room") as HTMLDivElement;
const store = {
    user: {} as WSUser
};
roomContainer.textContent = `Room: ${currentHost}`;

/* User Controls */

const addUserToList = (user: WSUser) => {
    const userElement = document.createElement("div");
    userElement.textContent = `${user.name}`;
    userElement.dataset.id = user.id; // Store user ID for easy access
    usersContainer.appendChild(userElement);
};

const removeUserFromList = (userId: string) => {
    const userElement = document.querySelector(`div[data-id="${userId}"]`);
    if (userElement) {
        usersContainer.removeChild(userElement);
    }
};

const updateUserInList = (user: WSUser) => {
    const userElement = document.querySelector(`div[data-id="${user.id}"]`);
    if (userElement) {
        userElement.textContent = user.name;
    }
};

/* WebSocket Connection */

const ws = new WebSocket(`ws://${currentHost}/ws`);

ws.onopen = () => {
    console.log("WebSocket connection established");
};

const processWelcomeMessage = (message: WSS2CUserWelcomeMessage) => {
    const { user, users, messages } = message;
    log(`Welcome ${user.name}, id: ${user.id}`);
    debug(`Users count:${users.length}, Messages count:${messages.length}`);
    store.user = user;
    usersContainer.innerHTML = ""; // Clear previous users
    users.filter((u) => u.id !== user.id).forEach((user) => {
        const userElement = document.createElement("div");
        userElement.textContent = `${user.name}`;
        userElement.dataset.id = user.id; // Store user ID for easy access
        usersContainer.appendChild(userElement);
    });
    messagesContainer.innerHTML = ""; // Clear previous messages
    messages.forEach((message) => {
        const messageElement = document.createElement("div");
        messageElement.textContent = `${message.user.name}: ${message.content}`;
        messagesContainer.appendChild(messageElement);
    });
};

const processUserConnected = (message: WSS2CUserConnected) => {
    const { user } = message;
    log(`User connected: ${user.name} (id: ${user.id})`);
    if( !store.user.id || store.user.id !== user.id) {
        addUserToList(user);
    }
};

const processUserDisconnected = (message: WSS2CUserDisconnected) => {
    const { user } = message;
    log(`User disconnected: ${user.name} (id: ${user.id})`);
    removeUserFromList(user.id);
};

const processUserUpdate = (message: WSS2CUserUpdate) => {
    const { user } = message;
    log(`User updated: ${user.name} (id: ${user.id})`);
    updateUserInList(user);
};

const processIncomingChatMessage = (message: WSS2CChatMessage) => {
    const { user, content } = message;
    const messageElement = document.createElement("div");
    messageElement.textContent = `${user.name}: ${content}`;
    messagesContainer.appendChild(messageElement);
};

ws.onmessage = (event) => {
    log(`Received message`);
    debug(`Received message: ${event.data}`);

    let message: WSMessage;
    try {
        message = JSON.parse(event.data) as WSMessage;
        debug(`Parsed message: ${JSON.stringify(message)}`);
        if (message.type === 's2c-chat') {
            processIncomingChatMessage(message as WSS2CChatMessage);
        } else if (message.type === 's2c-welcome') {
            processWelcomeMessage(message as WSS2CUserWelcomeMessage);
        } else if (message.type === 's2c-user-disconnected') {
            processUserDisconnected(message as WSS2CUserDisconnected);
        } else if (message.type === 's2c-user-update') {
            processUserUpdate(message as WSS2CUserUpdate);
        } else if (message.type === 's2c-user-connected') {
            processUserConnected(message as WSS2CUserConnected);
        }
    } catch (error) {
        console.error(`Failed to parse message: ${error}`);
        return;
    }
};

ws.onerror = (error) => {
    console.error(`WebSocket error: ${error}`);
};

ws.onclose = () => {
    console.log("WebSocket connection closed");
};

/* user controls */

const usernameInput = document.getElementById("usernameInput") as HTMLInputElement;
const messageInput = document.getElementById("messageInput") as HTMLInputElement;
const sendMessageButton = document.getElementById("sendMessageButton") as HTMLButtonElement;
messageInput.focus();

const sendMessageHandler = () => {
    const text = messageInput.value;
    if (!text) return;
    if (ws.readyState === WebSocket.OPEN) {
        const chatMessage: WSC2SChatMessage = {
            type: 'c2s-chat',
            content: text
        };
        if (usernameInput.value) {
            chatMessage.user = { name: usernameInput.value };
        }
        ws.send(JSON.stringify(chatMessage));
        console.log(`Sent message: ${text}`);
        messageInput.value = "";
        messageInput.focus();
    } else {
        console.log(`WebSocket not ready. State: ${ws.readyState}`);
    }
};

usernameInput.onkeydown = (event) => {
    if (event.key === "Enter") {
        messageInput.focus();
    }
};
messageInput.onkeydown = (event) => {
    if (event.key === "Enter") {
        sendMessageHandler();
    }
};
sendMessageButton.onclick = sendMessageHandler;
