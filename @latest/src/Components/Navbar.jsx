import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar({ cartCount }) { 
  return (
    <div className={styles.navbar}>

      <Link to="/" className={styles.logo}>
        Ecommerce
      </Link>

      <div className={styles.cart}>
        🛒{cartCount} Cart
      </div>

    </div>
  );
}

export default Navbar;