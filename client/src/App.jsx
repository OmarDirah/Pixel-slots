import { useState } from "react";

function App() {
  const symbols = ["Cherry", "Star", "Heart", "Gem", "Bell"];

  const [credits, setCredits] = useState(1000);
  const [bet, setBet] = useState(50);
  const [reels, setReels] = useState(["Cherry", "Star", "Heart"]);
  const [activity, setActivity] = useState([
    "Spun for 50 credits",
    "Won 150 credits",
    "Bought 500 credits",
  ]);

  function addActivity(message) {
    setActivity((prev) => [message, ...prev.slice(0, 4)]);
  }

  function getRandomSymbol() {
    const randomIndex = Math.floor(Math.random() * symbols.length);
    return symbols[randomIndex];
  }

  function handleSpin() {
    if (credits < bet) {
      addActivity("Not enough credits to spin");
      return;
    }

    const newReels = [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()];
    const isWin =
      newReels[0] === newReels[1] && newReels[1] === newReels[2];

    let newCredits = credits - bet;

    if (isWin) {
      const payout = bet * 3;
      newCredits += payout;
      addActivity(`Win! Matched ${newReels[0]} for ${payout} credits`);
    } else {
      addActivity(`Lost ${bet} credits`);
    }

    setReels(newReels);
    setCredits(newCredits);
  }

  function decreaseBet() {
    setBet((prev) => Math.max(10, prev - 10));
  }

  function increaseBet() {
    setBet((prev) => Math.min(200, prev + 10));
  }

  function buyCredits(amount) {
    setCredits((prev) => prev + amount);
    addActivity(`Bought ${amount} credits`);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#181028",
        color: "white",
        fontFamily: "Arial, sans-serif",
        padding: "24px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
            padding: "16px 20px",
            background: "#2a1f45",
            border: "3px solid #6f5aa5",
            borderRadius: "12px",
          }}
        >
          <div>
            <h1 style={{ margin: 0 }}>Pixel Slot Demo</h1>
            <p style={{ margin: "6px 0 0 0", color: "#cfc3ff" }}>
              Anime casino interface prototype
            </p>
          </div>

          <div
            style={{
              background: "#3a2c5f",
              padding: "10px 14px",
              borderRadius: "10px",
              border: "2px solid #8f7ad1",
            }}
          >
            Guest User
          </div>
        </header>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "20px",
          }}
        >
          <main
            style={{
              background: "#24183d",
              border: "3px solid #6f5aa5",
              borderRadius: "12px",
              padding: "24px",
            }}
          >
            <div
              style={{
                marginBottom: "20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "#31214f",
                padding: "14px 16px",
                borderRadius: "10px",
              }}
            >
              <div>
                <strong>Credits:</strong> {credits}
              </div>
              <div>
                <strong>Bet:</strong> {bet}
              </div>
            </div>

            <div
              style={{
                background: "#120c21",
                border: "3px solid #8f7ad1",
                borderRadius: "14px",
                padding: "24px",
                marginBottom: "20px",
              }}
            >
              <h2 style={{ textAlign: "center", marginTop: 0 }}>
                Slot Machine
              </h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "16px",
                  marginTop: "20px",
                }}
              >
                {reels.map((symbol, index) => (
                  <div
                    key={index}
                    style={{
                      height: "140px",
                      background: "#2c2044",
                      border: "3px solid #b19cff",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "24px",
                      fontWeight: "bold",
                    }}
                  >
                    {symbol}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              <button
                onClick={handleSpin}
                style={{
                  background: "#ff4fa3",
                  color: "white",
                  border: "none",
                  padding: "14px 22px",
                  borderRadius: "10px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                Spin
              </button>

              <button
                onClick={decreaseBet}
                style={{
                  background: "#5a4b8a",
                  color: "white",
                  border: "none",
                  padding: "14px 22px",
                  borderRadius: "10px",
                  fontSize: "16px",
                  cursor: "pointer",
                }}
              >
                Bet -
              </button>

              <button
                onClick={increaseBet}
                style={{
                  background: "#5a4b8a",
                  color: "white",
                  border: "none",
                  padding: "14px 22px",
                  borderRadius: "10px",
                  fontSize: "16px",
                  cursor: "pointer",
                }}
              >
                Bet +
              </button>
            </div>
          </main>

          <aside
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <div
              style={{
                background: "#24183d",
                border: "3px solid #6f5aa5",
                borderRadius: "12px",
                padding: "20px",
              }}
            >
              <h3 style={{ marginTop: 0 }}>Buy Credits</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <button
                  onClick={() => buyCredits(500)}
                  style={{
                    background: "#3fa7ff",
                    color: "white",
                    border: "none",
                    padding: "12px",
                    borderRadius: "10px",
                    cursor: "pointer",
                  }}
                >
                  Buy 500 Credits
                </button>
                <button
                  onClick={() => buyCredits(1000)}
                  style={{
                    background: "#3fa7ff",
                    color: "white",
                    border: "none",
                    padding: "12px",
                    borderRadius: "10px",
                    cursor: "pointer",
                  }}
                >
                  Buy 1000 Credits
                </button>
                <button
                  onClick={() => buyCredits(2500)}
                  style={{
                    background: "#3fa7ff",
                    color: "white",
                    border: "none",
                    padding: "12px",
                    borderRadius: "10px",
                    cursor: "pointer",
                  }}
                >
                  Premium Pack
                </button>
              </div>
            </div>

            <div
              style={{
                background: "#24183d",
                border: "3px solid #6f5aa5",
                borderRadius: "12px",
                padding: "20px",
              }}
            >
              <h3 style={{ marginTop: 0 }}>Recent Activity</h3>
              <ul style={{ paddingLeft: "18px", marginBottom: 0 }}>
                {activity.map((item, index) => (
                  <li key={index} style={{ marginBottom: "8px" }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default App;