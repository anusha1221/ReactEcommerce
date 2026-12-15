import { Link } from "react-router-dom";
import styles from "./ProductCard.module.css";
import {useNavigate} from "react-router-dom"
import StarRating from "./StarRating";

function ProductCard({ product,cart,incrementCart,decrementCart }) {
    const cartItem = cart.find(item=>item.id===product.id);
    const navigate = useNavigate();
    const quantity = cartItem ? cartItem.quantity:0;

  return (
    <div className={styles.card} onClick={()=>navigate(`/products/${product.id}`)}>

      <Link to={`/products/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className={styles.image}
        />
      </Link>

      <Link to={`/products/${product.id}`} className={styles.title}>
        {product.title}
      </Link>

      <p className={styles.price}>${product.price}</p>
      <StarRating rating={product.rating.rate} />

      <div className={styles.buttons}>
        <button className={styles.btn} disabled={quantity===0} onClick={(e) => {e.stopPropagation();decrementCart(product)}}>-</button>
        <span className={styles.quantity}>{quantity}</span>
        <button className={styles.btn} onClick={(e)=>{e.stopPropagation();incrementCart(product)}}>+</button>
      </div>

    </div>
  )
}

export default ProductCard;