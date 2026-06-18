import {Routes, Route} from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';

import Login from '../pages/Login';
import Register from '../pages/Register';
import Home from '../pages/Home';
import ProductDetails from '../pages/ProductDetails';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';
import OrderSuccess from '../pages/orderSuccess';
import Profile from '../pages/Profile';
import MyOrders from '../pages/MyOrders';
import OrderDetails from '../pages/OrderDetails';
import AdminDashboard from '../pages/AdminDashboard';
import AdminUsers from '../pages/AdminUsers';
import AdminProducts from '../pages/AdminProducts';
import AdminOrders from '../pages/AdminOrders';
import AddProduct from '../pages/AddProduct';
import EditProduct from '../pages/EditProduct';
import Chat from '../pages/Chat';

import ProtectedRoute from '../components/ProtectedRoute';
import AdminRoute from '../components/AdminRoute';
import Product from '../pages/Product';

export default function AppRoutes() {
    return(
        <Routes>
            {/* Public and Protected User Routes */}
            <Route element={<MainLayout />}>
                <Route path='/' element={<Home/>} />
                <Route path='/login' element={<Login/>} />
                <Route path='/register' element={<Register/>} />
                <Route path='/products' element={<Product/>} />
                <Route path='/products/:id' element={<ProductDetails/>} />
                <Route path='/cart' element={<Cart/>} />
                <Route path='/checkout' element={<Checkout/>} />
                <Route path='/chat' element={<Chat/>} />
                <Route path='/success' element={<OrderSuccess/>} />
                
                <Route path='/profile' element={<ProtectedRoute><Profile/></ProtectedRoute>} /> 
                <Route path='/my-orders' element={<ProtectedRoute><MyOrders/></ProtectedRoute>} />
                <Route path='/orders/:id' element={<ProtectedRoute><OrderDetails/></ProtectedRoute>} />
            </Route>

            {/* Admin Routes */}
            <Route path='/admin' element={<AdminRoute><AdminLayout/></AdminRoute>}>
                <Route index element={<AdminDashboard/>} />
                <Route path='users' element={<AdminUsers/>} />
                <Route path='products' element={<AdminProducts/>} />
                <Route path='orders' element={<AdminOrders/>} />
                <Route path='products/add' element={<AddProduct/>} />
                <Route path='products/edit/:id' element={<EditProduct/>} />
            </Route>
        </Routes>
    );
}