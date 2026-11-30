
function Quote({ quote, author, color, onNewQuote }) {
  return (
    <div className="quote-card">
      <h1 style={{ color: color }}>
        "{quote}"
      </h1>

      <p className="author">
        -{author}-
      </p>

      <button
        onClick={onNewQuote}
        style={{ backgroundColor: color }}
      >
        New quote
      </button>
    </div>
  );
}

export default Quote;

