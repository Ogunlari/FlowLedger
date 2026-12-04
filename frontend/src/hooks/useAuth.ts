import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { logout as logoutAction } from '@/features/auth/authSlice';

export const useAuth = () => {
  const { user, token } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  const logout = () => dispatch(logoutAction());

  return {
    user,
    token,
    isAuthenticated: Boolean(token),
    logout,
  };
};

export default useAuth;
