import React, { useState } from "react";

function Msg() {
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState(null);

  const sendSMS = async () => {
    if (!number || !message) {
      alert("Please enter both phone number and message");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/send-sms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ number, message }),
      });
      const data = await res.json();
      setResponse(data);
    } catch (err) {
      setResponse({ error: err.message });
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h2>Send SMS</h2>

      <div style={{ marginBottom: 10 }}>
        <label>Phone Number: </label>
        <input
          type="text"
          placeholder="e.g., 919876543210"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: 10 }}>
        <label>Message: </label>
        <textarea
          placeholder="Type your message here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          cols={40}
        />
      </div>

      <button onClick={sendSMS} style={{ padding: "8px 16px" }}>
        Send SMS
      </button>

      {response && (
        <div style={{ marginTop: 20 }}>
          <h3>Response:</h3>
          <pre>{JSON.stringify(response, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default Msg;
