import { io } from 'socket.io-client';


const socket = io('http://localhost:4000', {
  autoConnect: false,
  reconnection: true,
  reconnectionDelay: 1000,
  reconnectionAttempts: 5
});


socket.on('connect', () => {
  console.log('✅ Connected to WebSocket server:', socket.id);
});

socket.on('disconnect', () => {
  console.log('❌ Disconnected from WebSocket server');
});

socket.on('connect_error', (error) => {
  console.error('❌ Connection error:', error);
});

export default socket;