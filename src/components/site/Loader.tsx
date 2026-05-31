const rows = [
  { color: "red", count: 1 },
  { color: "red", count: 3 },
  { color: "orange", count: 5 },
  { color: "orange", count: 7 },
  { color: "green", count: 5 },
  { color: "green", count: 3 },
  { color: "green", count: 1 },
] as const;

const styles = `
  .loader-page {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #ffffff;
    font-family: Arial, sans-serif;
  }

  .loader {
    text-align: center;
    transform: scale(0.8);
    transform-origin: center;
  }

  .matrix {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    margin-bottom: 40px;
  }

  .row {
    display: flex;
    gap: 10px;
  }

  .dot {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #ccc;
    animation: pulse 1.8s infinite;
  }

  .dot:nth-child(1) {
    animation-delay: 0.1s;
  }

  .dot:nth-child(2) {
    animation-delay: 0.2s;
  }

  .dot:nth-child(3) {
    animation-delay: 0.3s;
  }

  .dot:nth-child(4) {
    animation-delay: 0.4s;
  }

  .dot:nth-child(5) {
    animation-delay: 0.5s;
  }

  .dot:nth-child(6) {
    animation-delay: 0.6s;
  }

  .dot:nth-child(7) {
    animation-delay: 0.7s;
  }

  .red {
    background: #b3202a;
    color: #b3202a;
  }

  .orange {
    background: #d98a4a;
    color: #d98a4a;
  }

  .green {
    background: #8cbf67;
    color: #8cbf67;
  }

  .title {
    font-size: clamp(26px, 6vw, 38px);
    font-weight: 700;
    color: #b3202a;
    letter-spacing: 1px;
    white-space: nowrap;
    animation: glow 2s infinite alternate;
  }

  .subtitle {
    margin-top: 10px;
    font-size: 14px;
    color: #444;
    letter-spacing: 2px;
  }

  .progress {
    width: 240px;
    height: 5px;
    margin: 30px auto 0;
    background: #eee;
    border-radius: 50px;
    overflow: hidden;
  }

  .bar {
    height: 100%;
    width: 40%;
    background: #b3202a;
    animation: loading 1.5s infinite;
  }

  @keyframes pulse {
    0%,
    100% {
      transform: scale(0.8);
      opacity: 0.4;
    }

    50% {
      transform: scale(1.3);
      opacity: 1;
      box-shadow: 0 0 15px currentColor;
    }
  }

  @keyframes glow {
    from {
      text-shadow: 0 0 0px #b3202a;
    }

    to {
      text-shadow:
        0 0 10px rgba(179, 32, 42, 0.4),
        0 0 20px rgba(179, 32, 42, 0.3);
    }
  }

  @keyframes loading {
    from {
      transform: translateX(-120%);
    }

    to {
      transform: translateX(320%);
    }
  }
`;

export function Loader() {
  return (
    <div className="loader-page" role="status" aria-label="Loading">
      <style>{styles}</style>

      <div className="loader">
        <div className="matrix">
          {rows.map((row, rowIndex) => (
            <div className="row" key={`${row.color}-${rowIndex}`}>
              {Array.from({ length: row.count }).map((_, dotIndex) => (
                <div className={`dot ${row.color}`} key={dotIndex} />
              ))}
            </div>
          ))}
        </div>

        <div className="title">TRUEWAY MACHINERIES</div>

        <div className="subtitle">NEXT GEN INDUSTRIAL LASER SYSTEM</div>

        <div className="progress">
          <div className="bar" />
        </div>
      </div>
    </div>
  );
}
