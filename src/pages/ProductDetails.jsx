import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../api/product.api";
import { addReview, getReviews } from "../api/review.api";
import ReviewForm from '../components/ReviewForm';
import ReviewList from "../components/ReviewList";

function ProductDetails() {
    const {id} = useParams();
    const [product, setProduct] = useState(null);
    const [reviews, setReviews] = useState([]);



const loadReviews = async() => {
    const data = await getReviews(id);
    setReviews(data.reviews);
 };

 const reviewSubmit = async (reviewData) => {
    await addReview(id, reviewData);
    loadReviews();
 };

 useEffect(()=>{
    const fetchProduct = async() => {
        try{
            const data = await getProductById(id);
            setProduct(data.product);
        }
        catch(error) {
       console.log(error);
        }
    };
    fetchProduct(); loadReviews();
 },[id]);

 if(!product) return (
     <div className="flex justify-center items-center min-h-[calc(100vh-64px)] bg-gray-50">
         <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-100 border-t-indigo-600"></div>
     </div>
 );

 

 return(
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                <div className="md:flex">
                    <div className="md:w-1/2 bg-white p-8 flex items-center justify-center min-h-[400px] border-b md:border-b-0 md:border-r border-gray-100">
                        {product.images?.[0] ? ( 
                            <img src={product.images?.[0]} className="max-w-full max-h-[500px] w-auto h-auto object-contain drop-shadow-sm rounded-lg" alt={product.name} /> 
                        ) : (
                             <div className="text-gray-400 text-lg">No Image Available</div>

                       
                        )}
                    </div>
                    <div className="md:w-1/2 p-8 lg:p-12 flex flex-col justify-center bg-gray-50/30">
                        <div className="uppercase tracking-wide text-sm text-indigo-600 font-bold mb-3 border border-indigo-100 bg-indigo-50 w-max px-3 py-1 rounded-full">Product Details</div>
                        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-4">{product.name}</h1>
                        
                        <div className="flex items-center space-x-4 mb-6">
                            <h3 className="text-4xl font-black text-gray-900">₹{product.price}</h3>
                            <div className="flex items-center bg-white border border-yellow-200 px-3 py-1.5 rounded-full shadow-sm">
                                <span className="text-yellow-500 mr-1">★</span>
                                <span className="text-yellow-700 font-bold">{product.averageRating || 0}</span>
                                <span className="text-gray-300 mx-2">|</span>
                                <span className="text-sm text-gray-500 font-medium">{product.numReviews} Reviews</span>
                            </div>
                        </div>

                        <p className="text-gray-600 text-lg leading-relaxed mb-10">{product.description}</p>
                        
                        <div className="mt-auto">
                            <button className="w-full bg-gray-900 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-md hover:bg-indigo-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 active:scale-95 flex items-center justify-center gap-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-extrabold text-gray-900 mb-6 border-b border-gray-100 pb-4">Write a Review</h3>
                    <ReviewForm onSubmit={reviewSubmit}/>
                </div>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-extrabold text-gray-900 mb-6 border-b border-gray-100 pb-4">Customer Reviews</h3>
                    <ReviewList reviews={reviews} />
                </div>
            </div>
        </div>
    </div>
 )

}
export default ProductDetails;