import { useAuth, useClerk, useUser } from "@clerk/clerk-react";
import axios from "axios";
import { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

const AppContext = createContext();

const AppContextProvider = (props) => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const [credits, setCredits] = useState(0);
    const [orders, setOrders] = useState([]);
    const { getToken } = useAuth();
    const { user } = useUser();
    const { isSignedIn, openSignIn, userId } = useClerk();
    const [image, setImage] = useState(null);
    const [resultImage, setResultImage] = useState(null);

    let navigate = useNavigate();

    const loadUserCredits = async () => {
        try {
            const token = await getToken();
            const response = await axios.get(`${backendUrl}/users/credits`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                }
            });

            if (response.status !== 200) {
                console.error('Failed to load user credits');
            }

            if (response.data.success == true) {
                console.log("credits loaded succesfully!")
                setCredits(response.data.data.credits);
            }
            else {
                toast.error('Failed to load user credits');;
            }
        } catch (error) {
            toast.error('Error loading user credits');
            console.error('Error loading user credits:', error);
        }
    }

    const removeBg = async (imageFile) => {
        try {
            if (!isSignedIn) {
                openSignIn();
                return;
            }

            setImage(imageFile);
            navigate('/result');
            const token = await getToken();
            const formData = new FormData();

            if (imageFile) {
                formData.append('file', imageFile);
            }

            console.log(token, image, resultImage);

            const { data: base64Image } = await axios.post(`${backendUrl}/images/remove-background`, formData, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });

            setResultImage(`data:image/png;base64,${base64Image}`);
            loadUserCredits();
        } catch (error) {
            if (error.response.data?.data?.credits === 0) {
                toast.error('Insufficient credits!');
            }
            console.error('Error removing background:', error);
        }
    }

    const getAllOrders = async () => {
        try {
            const token = await getToken();
            const response = await axios.get(`${backendUrl}/orders`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                }
            });

            if (response.status !== 200) {
                console.log("Orders fetched successfully!");
                return;
            }

            if (response.data.success === true) {
                console.log("Orders fetched successfully!");
                setOrders(response.data.data);
            } else {
                toast.error(response.data.message);
                console.error('Failed to fetch orders');
                toast.error('Failed to fetch orders');
            }
        } catch (error) {
            console.error('Error fetching orders:', error);
            toast.error('Error fetching orders');
        }
    }

    const contextValue = {
        backendUrl, credits, loadUserCredits, image, resultImage, removeBg, setImage, setResultImage, getAllOrders, orders, setOrders
    };

    return (
        <AppContext.Provider value={contextValue}>
            {props.children}
        </AppContext.Provider>
    );
}

export const useAppContext = () => {
    return useContext(AppContext);
}

export default AppContextProvider;