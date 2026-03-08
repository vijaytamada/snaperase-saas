import axios from "axios";
import toast from "react-hot-toast";

export const placeOrder = async ({ planId, getToken, onSuccess, backendUrl }) => {
    try {
        const token = await getToken();
        console.log(token)
        const response = await axios.post(`${backendUrl}/orders?planId=${planId}`,
            {},
            {
                headers: {
                    'Authorization': `Bearer ${token}`,
                }
            }
        )

        console.log(response)

        if (response.status === 200) {
            console.log("Calling Initialize payments fn!");
            initializePayment({ order: response.data.data, getToken, onSuccess, backendUrl });
        }
    } catch (error) {
        console.log(error)
        toast.error(error.message);
    }
}

const initializePayment = async ({ order, getToken, onSuccess, backendUrl }) => {
    var options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Credit Payment",
        description: "Credit Payment",
        order_id: order.id,
        handler: async (PaymentDetails) => {
            console.log(PaymentDetails)
            try {
                const token = await getToken();
                const response = await axios.post(`${backendUrl}/orders/verify`,
                    PaymentDetails,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (response.status === 200) {
                    toast.success("Credits added!");
                    onSuccess?.();
                }
            } catch (error) {
                toast.error(error.message)
            }
        },
    };
    var rzp1 = new Razorpay(options);
    rzp1.open();
}