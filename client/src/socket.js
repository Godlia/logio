//socket.js
import { io } from 'socket.io-client';
// uses the proxy, connects to same-origin
export const socket = io(); 