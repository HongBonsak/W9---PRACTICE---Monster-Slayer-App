import React from "react";

function Entity({ entityHealth, entityName }) {

  // make sure health doesnt go below 0 or above 100
  let health = entityHealth
  if (health > 100) {
    health = 100
  }
  if (health < 0) {
    health = 0
  }

  return (
    <section className="container">
      <h2>{entityName}</h2>
      <div className="healthbar">
        <div className="healthbar__value" style={{ width: health + "%" }}></div>
      </div>
    </section>
  );
}

export default Entity;