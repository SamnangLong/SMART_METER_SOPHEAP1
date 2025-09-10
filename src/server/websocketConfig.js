const socket = new WebSocket(
  `${import.meta.env.VITE_WEBSOCKET_SERVER}:${
    import.meta.env.VITE_WEBSOCKET_PORT
  }`
);

socket.onopen = () => console.log("✅ WebSocket connected");
socket.onmessage = (msg) => console.log("📩 Message:", msg.data);
socket.onerror = (err) => console.error("❌ WebSocket Error:", err);

export default socket;
