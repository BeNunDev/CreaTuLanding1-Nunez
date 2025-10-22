import React from "react";

function ItemListContainer({ greeting }) {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{greeting}</h1>
      <p>Encontrá muebles únicos y hechos a medida para tu hogar.</p>
    </div>
  );
}

export default ItemListContainer;
