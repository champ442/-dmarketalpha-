const items = [
  "DAILY PROFITS",
  "NO PREVIOUS EXPERIENCE REQUIRED",
  "VIP SIGNALS",
  "HIGH PROFITABILITY",
  "REAL RESULTS",
  "COPY & PASTE TRADES",
];

const TickerBar = () => {
  const repeated = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-4 bg-secondary/50 border-y border-border">
      <div className="animate-ticker flex whitespace-nowrap gap-8">
        {repeated.map((item, i) => (
          <span
            key={i}
            className="font-display text-lg sm:text-xl font-semibold uppercase tracking-widest text-primary"
          >
            {item} <span className="text-muted-foreground mx-4">·</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default TickerBar;
