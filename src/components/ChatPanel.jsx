import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import api from "../lib/api";

const socket = io(import.meta.env.VITE_SOCKET_URL || "http://localhost:5000", {
  autoConnect: false
});

const ChatPanel = ({ projectId, receiverId }) => {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    if (!projectId) {
      return undefined;
    }

    socket.connect();
    socket.emit("join:project", projectId);

    api.get(`/messages/${projectId}`).then(({ data }) => setMessages(data)).catch(() => setMessages([]));

    const handleNewMessage = (message) => {
      if (message.project === projectId || message.project?._id === projectId) {
        setMessages((prev) => [...prev, message]);
      }
    };

    socket.on("message:new", handleNewMessage);

    return () => {
      socket.emit("leave:project", projectId);
      socket.off("message:new", handleNewMessage);
    };
  }, [projectId]);

  const handleSend = async (event) => {
    event.preventDefault();
    if (!draft.trim()) {
      return;
    }

    const { data } = await api.post("/messages", {
      project: projectId,
      receiver: receiverId,
      content: draft
    });

    setMessages((prev) => [...prev, data]);
    setDraft("");
  };

  return (
    <div className="glass-card flex h-[420px] flex-col p-4">
      <h3 className="font-display text-xl font-semibold text-white">Manager Chat</h3>
      <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
        {messages.map((message) => (
          <div key={message._id} className="rounded-2xl bg-white/5 p-3 text-sm text-slate-200">
            <p className="font-semibold text-teal">{message.sender?.name || "You"}</p>
            <p className="mt-1">{message.content}</p>
          </div>
        ))}
      </div>
      <form onSubmit={handleSend} className="mt-4 flex gap-3">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Write a message"
          className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
        />
        <button className="primary-btn" type="submit">
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatPanel;

