import { call, all, takeEvery, put } from 'redux-saga/effects';
import { apiService } from '../API/api';
import {
  addToCartFailed,
  addToCartRequest,
  addToCartSuccess,
  getCartItemsFailed,
  getCartItemsRequest,
  getCartItemsSuccess,
  getProductFailed,
  getProductRequest,
  getProductSuccess,
} from '../Slices/ProductSlice';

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
    const response = yield call(apiService.addToCart, payload);
    if (response) {
      yield put(addToCartSuccess(response));
    } else {
      yield put(addToCartFailed(response));
    }
  } catch (error) {
    yield put(addToCartFailed({ message: error?.message }));
  }
};

const getCartItems = function* getCartItemsWorkerSaga({ payload }) {
  try {
    const response = yield call(apiService.getCartItems);
    if (response) {
      yield put(getCartItemsSuccess(response));
    } else {
      yield put(getCartItemsFailed(response));
    }
  } catch (error) {
    yield put(getCartItemsFailed({ message: error?.message }));
  }
};

export function* watchProductSaga() {
  yield all([
    takeEvery(getProductRequest.type, getProductsSaga),
    takeEvery(addToCartRequest.type, addToCartSaga),
    takeEvery(getCartItemsRequest.type, getCartItems),
  ]);
}
