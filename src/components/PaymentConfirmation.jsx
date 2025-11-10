// PaymentConfirmation - Author: Griffin Volquartsen
import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import OrderSummary from './OrderSummary';

function PaymentConfirmation() {
    
    const location = useLocation();
    // Ensure course and user default to empty objects even if location.state exists but is missing them
    const { course = {}, user = {} } = location.state || {};

    const [isPaid, setIsPaid] = useState(false);
    const [transactionId, setTransactionId] = useState(null);

    const handlePaymentSubmit = (event) => {
        
        if (event && typeof event.preventDefault === 'function') {
            event.preventDefault();
        }

        

        const newId = 'TID' + Math.floor(Math.random() * 1000000);
        // Store new ID
        setTransactionId(newId);

        setIsPaid(true);

    };

    return (
        <>
        
        <div className="min-h-screen bg-white flex items-center justify-center p-6">
            <div className="w-full max-w-3xl bg-gray-50/90 rounded-lg shadow-md p-6">
        {isPaid ? (
            // Confirmation Screen
                <div className="text-center text-gray-900">
                <h2 className="text-2xl text-green-600">Payment Successful!</h2>
                <p className="mt-2">Thank you, {user.name || 'Student'}, for enrolling in <span className="font-semibold">{course.title || 'this course'}</span>!</p>
                <p className="font-bold mt-2">Transaction ID: {transactionId}</p>

              
                <div className="mt-4 text-gray-900">
                    <OrderSummary course={course} user={user} />
                </div>

                <Link 
                to="/"
                className="mt-4 inline-block bg-blue-500 text-white py-2 px-4 rounded"
                >
                    Return to Home
                </Link>
                </div>
            ) : (
                <div>
                    <hr className="my-4 border-gray-200" />

                    <form onSubmit={handlePaymentSubmit}>
    {/* --- Section 1: Payment Details --- */}
    <h3 className="text-xl font-semibold text-gray-900">Payment Details</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
        
        {/* Cardholder Name */}
        <div>
            <label htmlFor="cardName" className="block text-sm font-medium text-gray-700">
                Cardholder Name
            </label>
            <input 
                type="text" 
                id="cardName" 
                className="mt-1 block w-full rounded-md border border-gray-300 bg-white text-gray-900 shadow-sm p-2" 
            />
        </div>

        {/* Card Number */}
        <div>
            <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700">
                Card Number
            </label>
            <input 
                type="text" 
                id="cardNumber" 
                className="mt-1 block w-full rounded-md border border-gray-300 bg-white text-gray-900 shadow-sm p-2" 
            />
        </div>

        {/* Expiry Date */}
        <div>
            <label htmlFor="expiry" className="block text-sm font-medium text-gray-700">
                Expiry Date (MM/YY)
            </label>
            <input 
                type="text" 
                id="expiry" 
                className="mt-1 block w-full rounded-md border border-gray-300 bg-white text-gray-900 shadow-sm p-2" 
            />
        </div>

        {/* CVV */}
        <div>
            <label htmlFor="cvv" className="block text-sm font-medium text-gray-700">
                CVV
            </label>
            <input 
                type="text" 
                id="cvv" 
                className="mt-1 block w-full rounded-md border border-gray-300 bg-white text-gray-900 shadow-sm p-2" 
            />
        </div>
    </div>

    {/* --- Section 2: Billing Address --- */}
    <h3 className="text-xl font-semibold text-gray-900 mt-6">Billing Address</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">

        {/* Street Address */}
        <div className="md:col-span-2">
            <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                Street Address
            </label>
            <input 
                type="text" 
                id="address" 
                className="mt-1 block w-full rounded-md border border-gray-300 bg-white text-gray-900 shadow-sm p-2" 
            />
        </div>

        {/* City */}
        <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700">
                City
            </label>
            <input 
                type="text" 
                id="city" 
                className="mt-1 block w-full rounded-md border border-gray-300 bg-white text-gray-900 shadow-sm p-2" 
            />
        </div>

        {/* State */}
        <div>
            <label htmlFor="state" className="block text-sm font-medium text-gray-700">
                State
            </label>
            <input 
                type="text" 
                id="state" 
                className="mt-1 block w-full rounded-md border border-gray-300 bg-white text-gray-900 shadow-sm p-2" 
            />
        </div>

        {/* ZIP Code */}
        <div>
            <label htmlFor="zip" className="block text-sm font-medium text-gray-700">
                ZIP Code
            </label>
            <input 
                type="text" 
                id="zip" 
                className="mt-1 block w-full rounded-md border border-gray-300 bg-white text-gray-900 shadow-sm p-2" 
            />
        </div>
    </div>
    
    <button 
        type="submit" 
        className="mt-6 w-full bg-green-600 text-white py-2 px-4 rounded shadow hover:bg-green-700"
    >
        Confirm Payment
    </button>
</form>       
                    </div>         
                )
            }
            </div>
        </div>
        </>
    );
}

export default PaymentConfirmation