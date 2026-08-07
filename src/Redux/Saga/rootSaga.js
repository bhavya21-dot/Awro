import { all } from 'redux-saga/effects';
import { watchAuthSaga } from './AuthSaga';
import { watchProductSaga } from './ProductSaga';

export default function* rootSaga() {
  yield all([watchAuthSaga(), watchProductSaga()]);
}
