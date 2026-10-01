import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './AuthSlice';
import productReducer from './ProductSlice';
import { api } from '../API';

const appReducer = combineReducers({
  auth: authReducer,
  product: productReducer,
  [api.reducerPath]: api.reducer,
});

export default appReducer;
