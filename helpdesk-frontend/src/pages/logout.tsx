
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/authAxios';
import authStore from '../store/authStore';

const LogoutPage :  React.FunctionComponent = () => {
    const navigate = useNavigate();
    const setUser = authStore((state) => state.setUser);
    const logoutStarted = useRef(false);

    useEffect(() => {
        if (logoutStarted.current) return;
        logoutStarted.current = true;

        const handleLogOut = async () => {
            try {
                await api.get('/sanctum/csrf-cookie');
                await api.post('/logout');
            } catch (error) {
                console.error('Error logging out:', error);
            } finally {
                setUser(null);
                navigate('/');
            }
        };

        void handleLogOut();
    }, [navigate, setUser]);

    return <div>Logging out...</div>;
}

export default LogoutPage
