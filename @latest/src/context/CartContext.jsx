
import { createContext, useState } from "react";

export const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);

    const incrementCart = (product) => {
        setCart(prevCart => {
            const existing = prevCart.find(
                item => item.id === product.id
            );

            if (existing) {
                return prevCart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    const decrementCart = (product) => {
        setCart(prevCart =>
            prevCart
                .map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter(item => item.quantity > 0)
        );
    };

    const totalCartCount = cart.reduce(
        (sum, item) => sum + item.price *
            item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cart,
                incrementCart,
                decrementCart,
                totalCartCount,
                cartTotal
            }}
        >
            {children}
        </CartContext.Provider>
    );
}
