import { Link } from "react-router-dom";

function OrderSuccess() {
    return (
        <div>
            <h1>Payment Successfull</h1>
            <Link to='/'>Go Home</Link>

        </div>
    );
}

export default OrderSuccess;