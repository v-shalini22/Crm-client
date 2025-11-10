// src/socket.js
import { io } from "socket.io-client";

// Connect to backend Socket.IO server
const socket = io("http://localhost:3001", {
  transports: ["websocket"],   // use websocket transport only
  reconnection: true,          // enable auto-reconnection
  reconnectionAttempts: 5,     // try reconnect 5 times
});

// Optional: log connection status
socket.on("connect", () => {
  console.log("Connected to Socket.IO server:", socket.id);
});

socket.on("disconnect", (reason) => {
  console.log("Disconnected from server:", reason);
});

export default socket;
