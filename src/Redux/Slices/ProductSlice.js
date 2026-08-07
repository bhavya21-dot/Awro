import { createSlice } from '@reduxjs/toolkit';
import { ProductReducer } from '../Reducers/ProductReducer';
import { PRODUCT_REDUCER } from './SliceKeys';

export const initialState = {
  products: [],
};

const productSlice = createSlice({
  name: PRODUCT_REDUCER,
  initialState: initialState,
  reducers: { ...ProductReducer },
});

export const {
  getProductFailed,
  getProductRequest,
  getProductSuccess,
  addToCartFailed,
  addToCartRequest,
  addToCartSuccess,
  resetCart,
  getCartItemsFailed,
  getCartItemsRequest,
  getCartItemsSuccess,
} = productSlice.actions;
const productReducer = productSlice.reducer;
export default productReducer;
