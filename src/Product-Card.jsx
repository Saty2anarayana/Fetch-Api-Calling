
function ProductCard({title,price,image,rating,description}){
console.log(rating)

    return(
        <>
        <div className="card">
            <img src={image} alt="image loading" />
            <p>{title}</p>
            <p>${price}</p>
            <p>{rating.rate}</p>
        </div>

        </>
    )
}

export default ProductCard