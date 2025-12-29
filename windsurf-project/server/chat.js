// server/chat.js

const WebSocket = require('ws');
const jwt = require('jsonwebtoken');
const env = require('./config/env');

/**
 * Sets up WebSocket chat with authentication and validation
 */
function setupChat(server) {
  const wss = new WebSocket.Server({ noServer: true });
  const rooms = {};

  server.on('upgrade', (request, socket, head) => {
    try {
      const pathname = new URL(request.url, `http://${request.headers.host}`).pathname;
      const courseId = pathname.split('/')[2];
      const token = new URL(request.url, `http://${request.headers.host}`).searchParams.get('token');

      // Authenticate user
      if (!token) {
        socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
        socket.destroy();
        return;
      }

      let decoded;
      try {
        decoded = jwt.verify(token, env.JWT_ACCESS_SECRET);
      } catch (error) {
        socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
        socket.destroy();
        return;
      }

      wss.handleUpgrade(request, socket, head, (ws) => {
        if (!rooms[courseId]) {
          rooms[courseId] = new Set();
        }
        rooms[courseId].add(ws);
        ws.courseId = courseId;
        ws.userId = decoded.id;
        ws.isAlive = true;
        wss.emit('connection', ws, request);
      });
    } catch (error) {
      socket.write('HTTP/1.1 400 Bad Request\r\n\r\n');
      socket.destroy();
    }
  });

  wss.on('connection', (ws) => {
    console.log(`Client connected to room ${ws.courseId}`);

    // Heartbeat to keep connection alive
    ws.on('pong', () => {
      ws.isAlive = true;
    });

    ws.on('message', (message) => {
      try {
        // Validate message size
        if (message.length > 10000) {
          ws.send(JSON.stringify({ error: 'Message too large' }));
          return;
        }

        console.log(`Received from ${ws.userId}: ${message}`);
        
        // Broadcast to room members
        if (rooms[ws.courseId]) {
          const broadcastMessage = JSON.stringify({
            userId: ws.userId,
            message: message.toString(),
            timestamp: new Date(),
          });

          rooms[ws.courseId].forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
              client.send(broadcastMessage);
            }
          });
        }
      } catch (error) {
        console.error('Error processing message:', error);
        ws.send(JSON.stringify({ error: 'Failed to process message' }));
      }
    });

    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
    });

    ws.on('close', () => {
      console.log(`Client disconnected from room ${ws.courseId}`);
      if (rooms[ws.courseId]) {
        rooms[ws.courseId].delete(ws);
        if (rooms[ws.courseId].size === 0) {
          delete rooms[ws.courseId];
        }
      }
    });
  });

  // Heartbeat interval to detect stale connections
  const interval = setInterval(() => {
    wss.clients.forEach((ws) => {
      if (!ws.isAlive) {
        ws.terminate();
        return;
      }
      ws.isAlive = false;
      ws.ping();
    });
  }, 30000);

  wss.on('close', () => {
    clearInterval(interval);
  });
}

module.exports = setupChat;
