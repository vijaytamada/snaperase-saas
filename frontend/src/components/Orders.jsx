import React, { useEffect } from 'react'
import { useAppContext } from '../context/AppContext'
import { plans } from '../assets/assets';

const Orders = () => {

    const { getAllOrders, orders } = useAppContext();

    console.log("Orders:", orders);

    useEffect(() => {
        const fn = async () => {
            await getAllOrders();
        }
        fn();
    }, [])

    return (
        <div className='min-h-screen'>
            {orders.length > 0 ? (
                <div className="flex flex-wrap gap-6 justify-center my-8">
                    {orders.map((order, idx) => (
                        <div
                            key={idx}
                            className="bg-white rounded-xl shadow-md p-6 w-full max-w-xs hover:shadow-lg transition-shadow"
                        >
                            <h3 className="text-lg font-semibold text-blue-600 mb-2">{plans.filter((e) => e.id == order.plan)[0].name} Plan</h3>
                            <p className="text-sm text-gray-500 mb-1">
                                <span className="font-medium text-gray-700">Order ID:</span> {order.orderId}
                            </p>
                            <p className="mb-1">
                                <span className="font-medium text-gray-700">Credits:</span> {order.credits}
                            </p>
                            <p className="mb-1">
                                <span className="font-medium text-gray-700">Amount:</span> ₹{order.amount}
                            </p>
                            <p className="mb-1">
                                <span className="font-medium text-gray-700">Status:</span>{" "}
                                <span className={order.payment ? "text-green-600 font-semibold" : "text-yellow-500 font-semibold"}>
                                    {order.payment ? "Paid" : "Failed"}
                                </span>
                            </p>
                            <p className="text-xs text-gray-400 mt-3">
                                {new Date(order.createdAt).toLocaleString()}
                            </p>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="max-w-md mx-auto p-6 text-center">
                    <h2 className="text-xl font-semibold mb-4">No Orders Found</h2>
                    <p>You have not placed any orders yet.</p>
                </div>
            )}
        </div>
    )
}

export default Orders