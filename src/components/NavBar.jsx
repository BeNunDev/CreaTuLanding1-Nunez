import React from "react";
import CartWidget from "./CartWidget";

function NavBar() {
  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>🪑 TuMuebleOnline</div>
      <ul style={styles.links}>
        <li>Inicio</li>
        <li>Productos</li>
        <li>Contacto</li>
      </ul>
      <CartWidget />
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#5C4033",
    color: "#fff",
    padding: "10px 20px",
  },
  logo: {
    fontSize: "1.5rem",
    fontWeight: "bold",
  },
  links: {
    display: "flex",
    listStyle: "none",
    gap: "20px",
    cursor: "pointer",
  },
};

export default NavBar;
