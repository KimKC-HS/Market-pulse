type MarketCardProps = {
  name: string;
  value: string;
  change: string;
};

function MarketCard({ name, value, change }: MarketCardProps) {
  const isPositive = change.startsWith("+");

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "16px",
        backgroundColor: "#fff",
      }}
    >
      <h2 style={{ fontSize: "16px", margin: "0 0 8px" }}>{name}</h2>

      <p
        style={{
          fontSize: "24px",
          fontWeight: "bold",
          margin: "0 0 8px",
        }}
      >
        {value}
      </p>

      <p
        style={{
          margin: 0,
          color: isPositive ? "green" : "red",
        }}
      >
        {change}
      </p>
    </div>
  );
}

export default MarketCard;