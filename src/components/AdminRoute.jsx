import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

function AdminRoute({children, }) {
    const {user} = useSelector((state)=> state.auth);
    console.log('admin user', user);
    if(!user || user.role!== "admin") {
        return (
            <Navigate to="/login" />
        );
    }
    return children;
}

export default AdminRoute;