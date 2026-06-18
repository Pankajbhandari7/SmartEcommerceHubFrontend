import {useState} from 'react';

function ReviewForm({onSubmit, }) {
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");

    const submitHandler = (e)=> {
        e.preventDefault();
        onSubmit({rating, comment, });
        setComment("");
        setRating(5);
        
    };
    return(
        <form onSubmit={submitHandler}>
            <select value={rating} onChange={(e)=>setRating(Number(e.target.value))}>
                  <option value={1}>1</option>
                <option value={2}>2</option>
                <option value={3}>3</option>
                <option value={4}>4</option>
                <option value={5}>5</option>
            </select>
            <textarea value={comment} onChange={(e)=> setComment(e.target.value)} />
                <button>Submit Review</button>
        </form>
    );
}

export default ReviewForm;