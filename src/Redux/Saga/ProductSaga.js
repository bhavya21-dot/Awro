import { call, all, takeEvery, put } from 'redux-saga/effects';
import { apiService } from '../API/api';
import {
  addToCartFailed,
  addToCartRequest,
  addToCartSuccess,
  applyCouponFailed,
  applyCouponRequest,
  applyCouponSuccess,
  createOrderFailed,
  createOrderRequest,
  createOrderSuccess,
  getCartItemsFailed,
  getCartItemsRequest,
  getCartItemsSuccess,
  getCouponsFailed,
  getCouponsRequest,
  getCouponsSuccess,
  getLocationFailed,
  getLocationRequest,
  getLocationSuccess,
  getOrderDetailsFailed,
  getOrderDetailsRequest,
  getOrderDetailsSuccess,
  getOrdersFailed,
  getOrdersRequest,
  getOrdersSuccess,
  getProductFailed,
  getProductRequest,
  getProductSuccess,
} from '../Slices/ProductSlice';

const getErrorPayload = error => ({
  status: error?.response?.status,
  response: error?.response?.data,
  message: error?.message,
});

const getProductsSaga = function* getProductsWorkerSaga() {
  try {
    const response = yield call(apiService.getProducts);
    if (response) {
      yield put(getProductSuccess(response));
    } else {
      yield put(getProductFailed(response));
    }
  } catch (error) {
    yield put(getProductFailed({ message: error?.message }));
  }
};

const addToCartSaga = function* addToCartWorkerSaga({ payload }) {
  try {
    const response = yield call(apiService.addToCart, payload.request);
    if (response) {
      yield put(
        addToCartSuccess({
          response,
          product: payload.product,
        }),
      );
    } else {
      yield put(addToCartFailed(response));
    }
  } catch (error) {
    yield put(addToCartFailed({ message: error?.message }));
  }
};

const getCartItems = function* getCartItemsWorkerSaga() {
  try {
    const response = yield call(apiService.getCartItems);
    if (response) {
      yield put(getCartItemsSuccess(response));
    } else {
      yield put(getCartItemsFailed(response));
    }
  } catch (error) {
    yield put(getCartItemsFailed(getErrorPayload(error)));
  }
};

const getCoupons = function* getCouponsWorkerSaga() {
  try {
    const response = yield call(apiService.getCoupons);
    if (response) {
      yield put(getCouponsSuccess(response));
    } else {
      yield put(getCouponsFailed(response));
    }
  } catch (error) {
    yield put(getCouponsFailed({ message: error?.message }));
  }
};

const applyCoupon = function* applyCouponsWorkerSaga({ payload }) {
  try {
    const response = yield call(apiService.applyCoupon, payload);
    if (response) {
      yield put(applyCouponSuccess(response));
    } else {
      yield put(applyCouponFailed(response));
    }
  } catch (error) {
    yield put(applyCouponFailed({ message: error?.message }));
  }
};

const getLocation = function* getLocationWorkerSaga() {
  try {
    const response = yield call(apiService.getLocation);
    if (response) {
      yield put(getLocationSuccess(response));
    } else {
      yield put(getLocationFailed(response));
    }
  } catch (error) {
    yield put(getLocationFailed({ message: error?.message }));
  }
};

const createOrder = function* createOrderWorkerSaga({ payload }) {
  try {
    const response = yield call(apiService.createOrder, payload);
    if (response) {
      yield put(createOrderSuccess(response));
      yield put(getCartItemsRequest());
    } else {
      yield put(createOrderFailed(response));
    }
  } catch (error) {
    yield put(createOrderFailed({ message: error?.message }));
  }
};

const getOrders = function* getOrdersWorkerSaga() {
  try {
    const response = yield call(apiService.getOrders);
    if (response) {
      yield put(getOrdersSuccess(response));
    } else {
      yield put(getOrdersFailed(response));
      //console.log('Orders: ', response);
    }
  } catch (error) {
    yield put(getOrdersFailed({ message: error?.message }));
  }
};

const getOrderDetails = function* getOrderDetailsWorkerSaga() {
  try {
    const response = yield call(apiService.getOrderDetails);
    if (response?.data) {
      yield put(getOrderDetailsSuccess(response));
    } else {
      yield put(getOrderDetailsFailed(response));
    }
  } catch (error) {
    yield put(getOrderDetailsFailed({ message: error?.message }));
  }
};

export function* watchProductSaga() {
  yield all([
    takeEvery(getProductRequest.type, getProductsSaga),
    takeEvery(addToCartRequest.type, addToCartSaga),
    takeEvery(getCartItemsRequest.type, getCartItems),
    takeEvery(getCouponsRequest.type, getCoupons),
    takeEvery(applyCouponRequest.type, applyCoupon),
    takeEvery(getLocationRequest.type, getLocation),
    takeEvery(createOrderRequest.type, createOrder),
    takeEvery(getOrdersRequest.type, getOrders),
    takeEvery(getOrderDetailsRequest.type, getOrderDetails),
  ]);
}
