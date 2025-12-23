import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import axios from 'axios';
import { setuser } from '../Slices/UserSlices';
import BaseUrl from '../BaseUrl';

const UserGuard = () => {
  const dispatch = useDispatch();
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (token) {
      axios.get(BaseUrl + "getUser")
        .then(res => {
          if (res.data.success) {
            dispatch(setuser(res.data.data));
          } else {
            // Invalid response → log out
            localStorage.removeItem('token');
          }
        })
        .catch(err => {
          console.error("User fetch failed:", err);
          localStorage.removeItem('token'); // Clear invalid token
        });
    }
  }, [dispatch, token]);

  // If no token → redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If token exists → render the protected content
  return <Outlet />;
};

export default UserGuard;