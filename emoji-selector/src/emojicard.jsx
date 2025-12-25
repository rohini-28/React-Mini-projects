export default function EmojiCard({ emoji, onSelect }) {
  return (
    <button
      onClick={() => onSelect(emoji)}
      style={{
        fontSize: "30px",
        margin: "10px",
        padding: "10px 15px",
        cursor: "pointer",
        borderRadius: "10px",
        border: "1px solid #ccc",
        backgroundColor: "white"
      }}
    >
      {emoji}
    </button>
  );
}
