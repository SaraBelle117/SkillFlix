// PaymentConfirmation - Author: Griffin Volquartsen
import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import OrderSummary from './OrderSummary';

function PaymentView() {
    
    const location = useLocation();
    const { course, user } = location.state || { course: {}, user: {} };

    const [isPaid, setIsPaid] = useState(false);
    const [transactionId, setTransactionId] = useState(null);

    const handlePaymentSubmit = (event) => {
        event.preventDefault();

        const newId = 'TID' + Math.floor(Math.random() * 1000000);
        // Store new ID
        setTransactionId(newId);

        setIsPaid(true);

    };

    return (
        <div className="container mx-auto p-4">
        {isPaid ? (
            // Confirmation Screen
                <div className="text-center">
                <h2 className="text-2xl text-green-600">Payment Succesful!</h2>
                <p>Thank you, {user.name}, for enrolling in {course.title}!</p>
                <p className="font-bold">Transaction ID: {transactionId}</p>

                <Link 
                to="/"
                className="mt-4 inline-block bg-blue-500 text-white py-2 px-4 rounded"
                >
                    Return to Home
                </Link>
                </div>
            ) : (
                <div>
                    <OrderSummary course={course} user={user} />

                    <hr className="my-4" />

                    <form onSubmit={handlePaymentSubmit}>
                        <h3 className="text-xl font-semibold">Payment Details</h3>
                        {/* (All your cardholder/card number fields go here) */}
                        
                        <h3 className="text-xl font-semibold mt-4">Billing Address</h3>
                        {/* (All your address fields go here) */}
                        
                        <button 
                            type="submit" 
                            className="mt-6 w-full bg-green-500 text-white py-2 px-4 rounded"
                        >
                            Confirm Payment
                        </button>
                    </form>       
                    </div>         
        )}
        </div>
    );
}

export default PaymentView