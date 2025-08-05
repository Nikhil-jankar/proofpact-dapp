import React, { useEffect, useState } from "react";
import {
  connectWallet as connectWalletContract,
  getMessage,
  setMessage,
  getAllMessages,
} from "./proofPact";

function App() {
  const [account, setAccount] = useState("");
  const [message, setMessageState] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [allMessages, setAllMessages] = useState([]);

  // Connect to wallet and initialize contract
  const connectWallet = async () => {
    const addr = await connectWalletContract();
    setAccount(addr);
    loadMessage();
    loadAllMessages();
  };

  // Read latest message from contract
  const loadMessage = async () => {
    const msg = await getMessage();
    setMessageState(msg);
  };

  // Read all messages from contract
  const loadAllMessages = async () => {
    const messages = await getAllMessages();
    setAllMessages(messages);
  };

  // Update message in contract
  const updateMessage = async () => {
    if (newMessage.trim() === "") return;
    try {
      await setMessage(newMessage);
      const latestMessage = await getMessage();
      setMessageState(latestMessage);
      setNewMessage("");
      loadAllMessages(); // Refresh list
    } catch (error) {
      console.error("Error updating message:", error);
    }
  };

  // Load on first render
  useEffect(() => {
    if (window.ethereum) {
      loadMessage();
      loadAllMessages();
      window.ethereum.on("accountsChanged", (acc) => {
        setAccount(acc[0]);
        loadMessage();
        loadAllMessages();
      });
    }
  }, []);

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>🧾 ProofPact DApp</h1>

      <button onClick={connectWallet}>
        {account
          ? `Connected: ${account.slice(0, 6)}...${account.slice(-4)}`
          : "Connect Wallet"}
      </button>

      <div style={{ marginTop: "2rem" }}>
        <h3>📜 Current Message:</h3>
        <p>{message || "Loading..."}</p>
      </div>

      <div style={{ marginTop: "2rem" }}>
        <h3>📚 All Messages:</h3>
        <ul>
          {allMessages.map((msg, index) => (
            <li key={index}>{msg}</li>
          ))}
        </ul>
      </div>

      <div style={{ marginTop: "2rem" }}>
        <input
          type="text"
          placeholder="New message"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          style={{ padding: "0.5rem", width: "300px" }}
        />
        <button onClick={updateMessage} style={{ marginLeft: "1rem" }}>
          Submit
        </button>
      </div>
    </div>
  );
}

export default App;
