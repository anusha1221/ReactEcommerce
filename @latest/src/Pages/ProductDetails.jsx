import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./ProductDetails.module.css";
import StarRating from "../Components/StarRating";
function ProductDetails({ cart, incrementCart, decrementCart }) {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const cartItem = cart.find(item => item.id === Number(id));
    const quantity = cartItem ? cartItem.quantity : 0;
    useEffect(() => {
        setProducts(null);
        fetch(`/api/products/${id}`)
            .then(res => {
            if (!res.ok) {
                throw new Error("Product not found");
            }
            return res.json();
        })
        .then(data => {
            setProduct(data);
        })
        .catch(error => {
            console.error(error);
        });
}, [id]);
    if (!product) return <p>Loading...</p>
    return (
        <>
            <Link to="/" className={styles.backButton}>
                ← Back to Home
            </Link>
            <div className={styles.container}>
                <div className={styles.imageSection}>
                    <img src={product.image} alt={product.title} />
                </div>
                <div className={styles.detailsSection}>
                    <h2>{product.title}</h2>
                    <StarRating rating={product.rating.rate} />
                    <p className={styles.description}>{product.description}</p>
                    <p className={styles.price}>${product.price.toFixed(2)}</p>
                    <p className={styles.category}>Category: {product.category}</p>
                </div>
                <div className={styles.buttons}>
                    <button
                        disabled={quantity === 0}
                        onClick={() => decrementCart(product)}>
                        -
                    </button>

                    <span>{quantity}</span>

                    <button onClick={() => incrementCart(product)}>
                        +
                    </button>
                </div>
            </div>
        </>
    )
}
export default ProductDetails;