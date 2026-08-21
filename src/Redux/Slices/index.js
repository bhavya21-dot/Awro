import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './AuthSlice';
import productReducer from './ProductSlice';

const appReducer = combineReducers({
  auth: authReducer,
  product: productReducer,
});

export default appReducer;
