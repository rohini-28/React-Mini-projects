 import { useState } from "react";
import EmojiCard from "./emojicard";
import './App.css'

export default function App() {
  const [selected, setSelected] = useState("");

  return (
    <div style={{  textAlign: "center", marginTop: "50px"}}>
      <h2>Emoji Selector</h2>

      <div>
        <EmojiCard emoji="😃" onSelect={setSelected} />
        <EmojiCard emoji="😍" onSelect={setSelected} />
        <EmojiCard emoji="🤩" onSelect={setSelected} />
        <EmojiCard emoji="😂" onSelect={setSelected} />
        <EmojiCard emoji="😡" onSelect={setSelected} />
      </div>

      <h3 style={{ marginTop: "20px" }}>
        Selected Emoji: <span style={{ fontSize: "40px" }}>{selected}</span>
      </h3>
    </div>
  );
}
