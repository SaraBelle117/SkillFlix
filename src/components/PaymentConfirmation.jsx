// PaymentConfirmation - Author: Griffin Volquartsen
import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import OrderSummary from './OrderSummary';

function PaymentConfirmation() {
    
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
    {/* --- Section 1: Payment Details --- */}
    <h3 className="text-xl font-semibold text-white">Payment Details</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
        
        {/* Cardholder Name */}
        <div>
            <label htmlFor="cardName" className="block text-sm font-medium text-gray-300">
                Cardholder Name
            </label>
            <input 
                type="text" 
                id="cardName" 
                className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm p-2" 
            />
        </div>

        {/* Card Number */}
        <div>
            <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-300">
                Card Number
            </label>
            <input 
                type="text" 
                id="cardNumber" 
                className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm p-2" 
            />
        </div>

        {/* Expiry Date */}
        <div>
            <label htmlFor="expiry" className="block text-sm font-medium text-gray-300">
                Expiry Date (MM/YY)
            </label>
            <input 
                type="text" 
                id="expiry" 
                className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm p-2" 
            />
        </div>

        {/* CVV */}
        <div>
            <label htmlFor="cvv" className="block text-sm font-medium text-gray-300">
                CVV
            </label>
            <input 
                type="text" 
                id="cvv" 
                className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm p-2" 
            />
        </div>
    </div>

    {/* --- Section 2: Billing Address --- */}
    <h3 className="text-xl font-semibold text-white mt-6">Billing Address</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">

        {/* Street Address */}
        <div className="md:col-span-2">
            <label htmlFor="address" className="block text-sm font-medium text-gray-300">
                Street Address
            </label>
            <input 
                type="text" 
                id="address" 
                className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm p-2" 
            />
        </div>

        {/* City */}
        <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-300">
                City
            </label>
            <input 
                type="text" 
                id="city" 
                className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm p-2" 
            />
        </div>

        {/* State */}
        <div>
            <label htmlFor="state" className="block text-sm font-medium text-gray-300">
                State
            </label>
            <input 
                type="text" 
                id="state" 
                className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm p-2" 
            />
        </div>

        {/* ZIP Code */}
        <div>
            <label htmlFor="zip" className="block text-sm font-medium text-gray-300">
                ZIP Code
            </label>
            <input 
                type="text" 
                id="zip" 
                className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm p-2" 
            />
        </div>
    </div>
    
    <button 
        type="submit" 
        className="mt-6 w-full bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600"
    >
        Confirm Payment
    </button>
</form>       
                    </div>         
        )}
        </div>
    );
}

export default PaymentConfirmation