const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "*" }
});

const accounts = {};

io.on('connection', (client) => {
    console.log('Client connected');

    client.on('getaccounts', (data) => {
        console.log(`Client No. ${data.value.clientID} asking for accounts`);
        io.emit('accounts', accounts);
    });

    client.on('modaccounts', (data) => {
        console.log(`Client No. ${data.value.clientID} asking to mod accounts`);

        const { username, attribute, value } = data.value;

        if (!accounts[username]) accounts[username] = {};
        accounts[username][attribute] = value;
    });

    client.on('senddata', (data) => {
        console.log(`Client No. ${data.value.clientID} sending type ${data.name} event`);
        io.emit(data.name, data.value);
    });
});

server.listen(process.env.PORT || 3000, () => {
    console.log("Server running");
});
