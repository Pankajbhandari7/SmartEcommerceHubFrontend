import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

function ProductCard({product}) {
const dispatch = useDispatch();
console.log(product);
console.log('images', product.images);
console.log('image', product.image);
console.log('ratingaverage', product.averageRating);
    return (
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group border border-gray-100">
            <div className="relative overflow-hidden aspect-w-1 aspect-h-1 sm:h-64 h-48 bg-white flex items-center justify-center p-6 border-b border-gray-50">
              {product.images?.length> 0 ? (
                <img
                src={product.images?.[0]}
                  alt={product.name}
                  className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500"
                /> 
              ) : (
                // <div className="text-gray-300 font-medium">No Images</div>
                 <img src="/watch.jpg" alt="No Image"/>
              )}
            </div>

            <div className="p-5 flex flex-col flex-grow bg-gray-50/30">
                <Link to={`/products/${product._id}`}>
                    <h3 className="text-lg font-bold text-gray-900 hover:text-indigo-600 line-clamp-1 transition-colors">{product.name}</h3>
                </Link>
                <div className="mt-2 flex items-center space-x-1 bg-white border border-yellow-100 shadow-sm w-max px-2 py-1 rounded-md">
                    <span className="text-yellow-500 text-sm">★</span>
                    <span className="text-sm text-yellow-700 font-bold">{product.averageRating || 0}</span>
                </div>
                <div className="mt-4 flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                     <p className="text-2xl font-extrabold text-gray-900 tracking-tight">₹{product.price}</p>
                     <button
                       onClick={() => {
                         console.log("Clicked", product);
                         dispatch(addToCart(product));
                       }}
                       className="bg-gray-900 text-white px-4 py-2 rounded-xl font-bold shadow-md hover:bg-indigo-600 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 active:scale-95"
                     >
                       Add
                     </button>
                </div>
            </div>
        </div>
    );
}
export default ProductCard;