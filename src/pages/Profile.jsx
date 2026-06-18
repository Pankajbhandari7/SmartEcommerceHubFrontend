import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";


import { fetchProfile, updateUserProfile } from "../features/user/userSlice";



function Profile() {
    const dispatch = useDispatch();
    const {profile} = useSelector((state)=> state.user);
    const navigate = useNavigate();

    const [name, setName] = useState("");

  useEffect(()=> {
    dispatch(fetchProfile());
  },[dispatch]);


    useEffect(()=> {
        if(profile){
            setName(profile.name);
        }
    },[profile]);

    const submitHandler = (e)=> {
        e.preventDefault();
        dispatch(updateUserProfile({name, }));
        navigate('/');
    };

const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
};

    
    return(
        <div className="min-h-[calc(100vh-64px)] bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex justify-center">
            <div className="max-w-md w-full">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-8 text-center relative">
                        <div className="h-24 w-24 rounded-full bg-white mx-auto flex items-center justify-center mb-4 shadow-md relative z-10 text-4xl text-indigo-600 font-bold">
                            {profile?.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <h1 className="text-2xl font-bold text-white relative z-10">{profile?.name || 'User Profile'}</h1>
                        <p className="text-indigo-100 mt-1 relative z-10">{profile?.email}</p>
                    </div>
                    
                    <div className="p-8">
                        <h3 className="text-lg font-bold text-gray-900 mb-6 border-b pb-4">Edit Profile</h3>
                        {profile ? (
                            <form onSubmit={submitHandler} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Display Name</label>
                                    <input 
                                        type="text"
                                        value={name} 
                                        onChange={(e)=>setName(e.target.value)} 
                                        className="mt-1 appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                                    />
                                </div>
                                <button 
                                    type="submit"
                                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-sm font-bold text-white bg-gray-900 hover:bg-gray-800 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 transition-all active:scale-95"
                                >
                                    Save Changes
                                </button>

                            <button  onClick={handleLogout}
    className="w-full mt-4 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition"
>    Logout   </button>

                                
                            </form>
                        ) : (
                            <div className="flex justify-center py-8">
                                <div className="animate-spin rounded-full h-8 w-8 border-2 border-indigo-100 border-t-indigo-600"></div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Profile;