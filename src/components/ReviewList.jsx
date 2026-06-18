function ReviewList({reviews, }) {
    return(
        <div>
            <h3>Reviews</h3>
            {
                reviews.map((review)=> (
                    <div key={review._id} 
                    style={{border:'1px solid #ddd', margin:10, padding:10,  }} >
        <h4>{review.user?.name}</h4>
        <p> ⭐ {review.rating}</p>
        <p>{review.comment}</p>

                            </div>
                ))
            }
        </div>
    )
}
export default ReviewList;