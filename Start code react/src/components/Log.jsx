import React from "react";

function Log({ logMessages }) {

  const reversedLogs = [...logMessages].reverse()

  return (
    <section id="log" className="container">
      <h2>Battle Log</h2>
      <ul>
        {reversedLogs.map((log, index) => (
          <li key={index}>
            {/* player is purple, monster is orange */}
            <span className={log.isPlayer ? "log--player" : "log--monster"}>
              {log.isPlayer ? "Player" : "Monster"}
            </span>
            {/* damage is red, heal is green */}
            <span className={log.isDamage ? "log--damage" : "log--heal"}>
              {log.text}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Log;