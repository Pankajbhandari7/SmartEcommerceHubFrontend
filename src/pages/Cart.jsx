import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, increaseQty, decreaseQty, clearCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

function Cart() {
  const dispatch = useDispatch();
  const {cartItems} = useSelector((state)=> state.cart);

  const totalPrice = cartItems.reduce((acc,item)=> acc + item.price * item.qty, 0);
 
  return(
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-8">Shopping Cart</h1>
            
            {cartItems.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
                    <div className="text-gray-400 mb-4 flex justify-center">
                        <svg className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Your cart is empty</h3>
                    <p className="text-gray-500 mb-6">Looks like you haven't added anything to your cart yet.</p>
                    <Link to="/products" className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors">
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 sm:p-8">
                        <div className="flow-root">
                            <ul className="-my-6 divide-y divide-gray-200">
                                {cartItems.map((item)=>(
                                    <li key={item._id} className="py-6 flex items-center sm:flex-row flex-col gap-6">
                                        <div className="flex-shrink-0 w-24 h-24 bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm p-2 flex items-center justify-center">
                                            {item.image ? (
                                                <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No Img</div>
                                            )}
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between w-full">
                                            <div className="flex justify-between items-start text-base font-medium text-gray-900">
                                                <h3 className="text-lg hover:text-indigo-600 transition-colors font-bold">
                                                    <Link to={`/products/${item._id}`}>{item.name}</Link>
                                                </h3>
                                                <p className="ml-4 whitespace-nowrap text-xl font-extrabold text-indigo-900">₹{item.price}</p>
                                            </div>
                                            <div className="mt-4 flex items-center justify-between">
                                                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden shadow-sm">
                                                    <button onClick={()=>dispatch(decreaseQty(item._id))} className="px-3 py-1 bg-gray-50 text-gray-600 hover:bg-gray-200 hover:text-indigo-600 transition-colors border-r border-gray-300 font-bold">-</button>
                                                    <span className="px-4 py-1 font-bold text-gray-900 min-w-[2.5rem] text-center bg-white">{item.qty}</span>
                                                    <button onClick={()=>dispatch(increaseQty(item._id))} className="px-3 py-1 bg-gray-50 text-gray-600 hover:bg-gray-200 hover:text-indigo-600 transition-colors border-l border-gray-300 font-bold">+</button>
                                                </div>
                                                <button onClick={()=>dispatch(removeFromCart(item._id))} className="text-sm font-bold text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg transition-colors flex items-center">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-200 p-6 sm:p-8 bg-gray-50">
                        <div className="flex justify-between text-xl font-bold text-gray-900 mb-6 bg-indigo-50 p-6 rounded-xl border border-indigo-100">
                            <p className="text-indigo-900">Order Subtotal</p>
                            <p className="text-3xl text-indigo-700">₹{totalPrice}</p>
                        </div>
                        <div className="mt-6 flex flex-col sm:flex-row gap-4">
                            <button onClick={()=>dispatch(clearCart())} className="flex-1 bg-white border border-gray-300 text-gray-700 px-6 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors text-center shadow-sm">
                                Clear Cart
                            </button>
                            <Link to="/checkout" className="flex-1 bg-gray-900 text-white px-6 py-4 rounded-xl font-bold shadow-md hover:bg-indigo-600 hover:shadow-lg hover:-translate-y-0.5 transition-all text-center flex items-center justify-center">
                                Proceed to Checkout
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    </div>
  )
}

export default Cart;