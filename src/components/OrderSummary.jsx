// OrderSummary - Author: Griffin Volquartsen

function OrderSummary({course, user}) {
    
    // Check if data is not loaded
    if (!course || !user) {
        return null;
    }

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
            <p>Course: {course.title}</p>
            <p>Price: ${course.price}</p>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
        </div>
    )
}

export default OrderSummary