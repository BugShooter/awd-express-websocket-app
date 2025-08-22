declare interface WSMessage {
    type: string;
    id?: string;
    [key: string]: any;
}

declare interface WSUser {
    id: string;
    name: string;
}

declare interface WSS2CUserWelcomeMessage extends WSMessage {
    type: 's2c-welcome';
    user: WSUser;
    users: Array<WSUser>;
    messages: Array<WSS2CChatMessage>;
}

declare interface WSS2CUserConnected extends WSMessage {
    type: 's2c-user-connected';
    user: WSUser;
}
declare interface WSS2CUserDisconnected extends WSMessage {
    type: 's2c-user-disconnected';
    user: WSUser;
}

declare interface WSS2CUserUpdate extends WSMessage {
    type: 's2c-user-update';
    user: WSUser;
}

declare interface WSS2CChatMessage extends WSMessage {
    type: 's2c-chat';
    user: WSUser;
    content: string;
}
declare interface WSC2SChatMessage extends WSMessage {
    type: 'c2s-chat';
    user?: {
        name: string;
    },
    content: string;
}

