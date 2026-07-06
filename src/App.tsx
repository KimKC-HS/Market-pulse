import MarketCard from "./components/MarketCard";

function App() {
  const marketData = [
    { name: "S&P 500", value: "6,240", change: "+0.42%" },
    { name: "Nasdaq", value: "20,180", change: "+0.68%" },
    { name: "Bitcoin", value: "$62,400", change: "-1.21%" },
    { name: "Gold", value: "$2,340", change: "+0.31%" },
    { name: "WTI Oil", value: "$81.20", change: "-0.85%" },
    { name: "VIX", value: "14.8", change: "+2.10%" },
  ];

  return (
    <main style={{ padding: "32px", fontFamily: "Arial, sans-serif" }}>
      <h1>Market Pulse</h1>
      <p>Global market dashboard for quick risk-on / risk-off checks.</p>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "16px",
          marginTop: "24px",
        }}
      >
        {marketData.map((item) => (
          <MarketCard
            key={item.name}
            name={item.name}
            value={item.value}
            change={item.change}
          />
        ))}
      </section>
    </main>
  );
}

export default App;