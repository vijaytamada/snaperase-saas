import { useAuth, useUser } from '@clerk/clerk-react';
import { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const UserSyncHandler = () => {
    const { isLoaded, isSignedIn, getToken } = useAuth();
    const { user } = useUser();
    const [synced, setSynced] = useState(false);
    const { loadUserCredits } = useAppContext();


    useEffect(() => {
        const saveUser = async () => {
            if (!isLoaded || !isSignedIn || synced) return;

            try {
                const token = await getToken();
                if (!token) {
                    console.error("No token available for user sync.");
                    return;
                }

                setSynced(true);
                await loadUserCredits();
            }
            catch (error) {
                console.error("Error saving user:", error);
                toast.error("Unable to created account. Please try again.");
            }
        }

        saveUser();
    }, [isLoaded, isSignedIn, user, getToken, user, synced]);

    return null;
}

export default UserSyncHandler;