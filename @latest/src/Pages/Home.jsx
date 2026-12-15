import Products from '../Components/Products'
function Home({cart,incrementCart,decrementCart}) {

    return (
        <>
            <Products cart={cart}
            incrementCart={incrementCart}
            decrementCart={decrementCart}/>
        </>
    )
}
export default Home;