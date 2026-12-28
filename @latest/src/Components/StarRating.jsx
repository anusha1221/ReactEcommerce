import Styles from './StarRating.module.css'
function StarRating({ rating }) {
    const roundedRating = Math.round(rating);
    return (
        <div>
            {[...Array(5)].map((_, index) => (
                <span key={index} className={index < roundedRating ? Styles.filled : Styles.empty}> 
                    {index < roundedRating ? "★" : "☆"}
                </span>
            ))}({roundedRating})
        </div>
    );
}

export default StarRating;