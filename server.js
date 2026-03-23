const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express()
const server = http.createServer(server);
const io = new Server(server);

const accounts = {}

io.on('connection', (client) => {
    console.log('Client connected');

    client.on('getaccounts', (event) => {
        console.log(`Client No. ${data.value.clientID} asking for accounts`);
        io.emit('accounts', accounts);
    });

    client.on('modaccounts', (event) => {
        console.log(`Client No. ${data.value.clientID} asking to mod accounts`);
        accounts[event.value.username][event.value.attribute] = event.value.value
    });

    client.on('senddata', (data) => {
        console.log(`Client No. ${data.value.clientID} sending type ${data.name} event`);
        io.emit(data.name, data.value);
    });
});
