import {useSelector, useDispatch} from 'react-redux';
import {createPaymentOrder, verifyPayment} from '../api/payment.api';

import {clearCart} from '../features/cart/cartSlice';

function Checkout() {
  const dispatch = useDispatch();

  const {cartItems} = useSelector((state)=> state.cart);

  const totalPrice = cartItems.reduce((acc,item)=> acc+item.price * item.qty, 0);



const loadScript = (src) => {
  return new Promise((resolve) => {
    const script = document.createElement("script");

    script.src = src;

    script.onload = () => {
      resolve(true);
    };

    script.onerror = () => {
      resolve(false);
    };

    document.body.appendChild(script);
  });
};

const handlePayment = async () => {
  const res = await loadScript(
    "https://checkout.razorpay.com/v1/checkout.js"
  );

  if (!res) {
    alert("Razorpay SDK failed to load");
    return;
  }

  try {
    // 1. create order in DB
    const orderResponse = await fetch(
      "http://localhost:5000/api/orders",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          orderItems: cartItems,
           shippingAddress: {
    address,
    city,
    state,
    country,
    pincode,
  },
          paymentMethod: "Online",
          totalPrice,
        }),
      }
    );

    const orderData = await orderResponse.json();
    const backendOrder = orderData.order;

    // 2. create razorpay order
    const razorPayData = await createPaymentOrder({
      amount: totalPrice,
      orderId: backendOrder._id,
    });

    // 3. Razorpay options
    const options = {
      key: razorPayData.key,
      amount: razorPayData.order.amount,
      currency: razorPayData.order.currency,
      name: "Smart Commerce Hub",
      description: "Order Payment",
      order_id: razorPayData.order.id,

      handler: async function (response) {
        const verifyData = await verifyPayment({
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
        });

        if (verifyData.success) {
          dispatch(clearCart());
          alert("Payment Successful");
        }
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  } catch (error) {
    console.log(error);
  }
};



  return(
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex justify-center">
        <div className="max-w-xl w-full">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-100 bg-gray-50">
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight text-center">Secure Checkout</h1>
                </div>
                
                <div className="p-8">
                    <div className="bg-indigo-50 rounded-xl p-6 mb-8 flex justify-between items-center border border-indigo-100">
                        <div>
                            <p className="text-sm text-indigo-800 uppercase tracking-wide font-semibold mb-1">Order Total</p>
                            <h2 className="text-4xl font-extrabold text-indigo-900">₹{totalPrice}</h2>
                        </div>
                        <div className="text-indigo-400 bg-white p-3 rounded-full shadow-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                    </div>
                    
                    <button 
                        onClick={handlePayment}
                        className="w-full bg-gray-900 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-md hover:bg-gray-800 hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center space-x-3 active:scale-95"
                    >
                        <span>Pay with Razorpay</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                    </button>
                    <p className="text-center text-sm text-gray-500 mt-6 flex items-center justify-center bg-green-50 text-green-700 py-2 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                        </svg>
                        Payments are secure and encrypted
                    </p>
                </div>
            </div>
        </div>
    </div>
  )

}
export default Checkout;