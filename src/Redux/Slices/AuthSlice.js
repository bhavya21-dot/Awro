import { createSlice } from '@reduxjs/toolkit';
import { AuthReducer } from '../Reducers/AuthReducer';
import { AUTH_REDUCER } from './SliceKeys';

export const initialState = {
  userToken: '',
};

const authSlice = createSlice({
  name: AUTH_REDUCER,
  initialState: initialState,
  reducers: {
    ...AuthReducer,
  },
});

export const {
  refreshTokenRequest,
  refreshTokenFailed,
  refreshTokenSuccess,
  loginFailed,
  loginSuccess,
  loginrequest,
  setToken,
  logoutFailed,
  logoutRequest,
  logoutSuccess,
  logout,
} = authSlice.actions;

const authReducer = authSlice.reducer;
export default authReducer;
