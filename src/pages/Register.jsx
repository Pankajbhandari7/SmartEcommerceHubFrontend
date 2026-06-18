import { useState, } from "react";
import { useDispatch } from "react-redux";
import { register } from "../features/auth/authSlice";
import { Link } from "react-router-dom";

function Register () {
const dispatch = useDispatch();

const [formData, setFormData] = useState({
    name:"",
    email:"",
    password:"",
});

const submitHandler = (e)=>{
    e.preventDefault();
    console.log("REGISTER CLICKED");
    dispatch(register(formData));
};
console.log(formData);
return(
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Create your account</h2>
            <p className="mt-2 text-center text-sm text-gray-600">
                Already have an account? <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">Sign in here</Link>
            </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
            <div className="bg-white py-8 px-4 shadow-sm sm:rounded-2xl sm:px-10 border border-gray-100">
                <form className="space-y-6" onSubmit={submitHandler}>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Full Name</label>
                        <div className="mt-1">
                             <input 
                                type="text" 
                                placeholder="John Doe"
                                required
                                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                onChange={(e)=>setFormData({...formData, name: e.target.value,})}  
                             />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email address</label>
                        <div className="mt-1">
                            <input 
                                type="email" 
                                placeholder="you@example.com"
                                required
                                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                onChange={(e)=> setFormData({...formData, email:e.target.value,})} 
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <div className="mt-1">
                            <input 
                                type="password" 
                                placeholder="••••••••"
                                required
                                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                onChange={(e)=> setFormData({...formData, password:e.target.value,})} 
                            />
                        </div>
                    </div>

                    <div>
                        <button 
                            type="submit"
                            className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all active:scale-95"
                        >
                            Register
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
)

}

export default Register;