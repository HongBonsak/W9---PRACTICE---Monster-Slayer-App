import React, { useState } from "react";
import Entity from "./Entity.jsx";
import GameOver from "./GameOver.jsx";
import Log from "./Log.jsx";

// helper function to get a random number between min and max
// this was already given in the start code
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// creates a log object for an attack
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

// creates a log object for a heal
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {

  // states
  const [playerHealth, setPlayerHealth] = useState(100);
  const [monsterHealth, setMonsterHealth] = useState(100);
  const [turnCount, setTurnCount] = useState(0);
  const [logs, setLogs] = useState([]);

  // computed values (dont need state because we can calculate them)
  // game is over if one of them reaches 0
  const gameOver = playerHealth <= 0 || monsterHealth <= 0;

  // figure out who won
  let winner = ""
  if (playerHealth <= 0 && monsterHealth <= 0) {
    winner = "Its a draw !"
  } else if (playerHealth <= 0) {
    winner = "Monster has won !"
  } else if (monsterHealth <= 0) {
    winner = "Player has won !"
  }

  // special attack only available every 3 turns
  const canSpecial = turnCount !== 0 && turnCount % 3 === 0;

  // helper to add log to the list
  function addLog(logEntry) {
    setLogs((prev) => [logEntry, ...prev]);
  }

  // attack button - player attacks monster, monster attacks back
  function attackMonster() {
    const playerDmg = getRandomValue(5, 12);
    const monsterDmg = getRandomValue(5, 12);

    // update monster health
    setMonsterHealth((prev) => {
      let newHealth = prev - playerDmg
      if (newHealth < 0) newHealth = 0
      return newHealth
    });

    // update player health
    setPlayerHealth((prev) => {
      let newHealth = prev - monsterDmg
      if (newHealth < 0) newHealth = 0
      return newHealth
    });

    setTurnCount((prev) => prev + 1);

    addLog(createLogAttack(true, playerDmg));
    addLog(createLogAttack(false, monsterDmg));
  }

  // special attack - bigger damage, only every 3 turns
  function specialAttack() {
    const playerDmg = getRandomValue(8, 25);
    const monsterDmg = getRandomValue(5, 12);

    setMonsterHealth((prev) => {
      let newHealth = prev - playerDmg
      if (newHealth < 0) newHealth = 0
      return newHealth
    });

    setPlayerHealth((prev) => {
      let newHealth = prev - monsterDmg
      if (newHealth < 0) newHealth = 0
      return newHealth
    });

    setTurnCount((prev) => prev + 1);

    addLog(createLogAttack(true, playerDmg));
    addLog(createLogAttack(false, monsterDmg));
  }

  // heal - player heals themselves but monster still attacks
  function healPlayer() {
    const healAmt = getRandomValue(8, 15);
    const monsterDmg = getRandomValue(5, 12);

    setPlayerHealth((prev) => {
      let newHealth = prev + healAmt - monsterDmg
      if (newHealth > 100) newHealth = 100
      if (newHealth < 0) newHealth = 0
      return newHealth
    });

    setTurnCount((prev) => prev + 1);

    addLog(createLogHeal(healAmt));
    addLog(createLogAttack(false, monsterDmg));
  }

  // kill yourself button - instant lose
  function killYourself() {
    setPlayerHealth(0);
    addLog({ isPlayer: true, isDamage: true, text: " gave up!" });
  }

  // reset everything for new game
  function restartGame() {
    setPlayerHealth(100);
    setMonsterHealth(100);
    setTurnCount(0);
    setLogs([]);
  }

  return (
    <>
      <Entity entityHealth={monsterHealth} entityName="Monster Health" />
      <Entity entityHealth={playerHealth} entityName="Your Health" />

      {/* show game over section when game is done */}
      {gameOver && <GameOver title={winner} restartGame={restartGame} />}

      {/* hide buttons when game is over */}
      {!gameOver && (
        <section id="controls">
          <button onClick={attackMonster}>ATTACK</button>
          <button onClick={specialAttack} disabled={!canSpecial}>SPECIAL !</button>
          <button onClick={healPlayer}>HEAL</button>
          <button onClick={killYourself}>KILL YOURSELF</button>
        </section>
      )}

      {/* only show log if there are messages */}
      {logs.length > 0 && <Log logMessages={logs} />}
    </>
  );
}

export default Game;