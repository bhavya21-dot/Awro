import { createSlice } from '@reduxjs/toolkit';
import { ProductReducer } from '../Reducers/ProductReducer';
import { PRODUCT_REDUCER } from './SliceKeys';

export const initialState = {
  products: [],
  cartItems: [],
  cartLoaded: false,
  isPast: false,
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
  updateCartItemQuantity,
  getCouponsRequest,
  getCouponsFailed,
  getCouponsSuccess,
  applyCouponFailed,
  applyCouponRequest,
  applyCouponSuccess,
  setCouponData,
  getLocationFailed,
  getLocationRequest,
  getLocationSuccess,
  createOrderFailed,
  createOrderRequest,
  createOrderSuccess,
  resetCreateOrder,
  getOrdersFailed,
  getOrdersRequest,
  getOrdersSuccess,
  getOrderDetailsRequest,
  getOrderDetailsFailed,
  getOrderDetailsSuccess,
  resetRes,
  getCartReset,
  addToCartReset,
} = productSlice.actions;
const productReducer = productSlice.reducer;
export default productReducer;
