import { call, put, takeEvery, all } from 'redux-saga/effects';
import { apiService } from '../API/api';
import { GLOBAL } from '../../Helpers/Global';
import {
  loginFailed,
  loginrequest,
  loginSuccess,
  logoutFailed,
  logoutRequest,
  logoutSuccess,
  refreshTokenFailed,
  refreshTokenRequest,
  refreshTokenSuccess,
} from '../Slices/AuthSlice';

const refreshTokenSaga = function* refreshTokenWorkerSaga() {
  try {
    const response = yield call(apiService.refreshToken);
    if (response && response?.token) {
      //console.log(response?.token);
      GLOBAL.refreshToken = response?.token;
      yield put(refreshTokenSuccess(response));
    } else {
      yield put(refreshTokenFailed(response));
    }
  } catch (error) {
    yield put(refreshTokenFailed({ message: error?.message }));
  }
};

// const loginSaga = function* loginWorkerSaga({ payload }) {
//   try {
//     const response = yield call(apiService.login, payload);
//     if (response && response?.userToken) {
//       GLOBAL.userToken = response?.userToken;
//       yield put(loginSuccess(response));
//       console.log('Login Response: ', response);
//     } else {
//       yield put(loginFailed(response));
//     }
//   } catch (error) {
//     yield put(loginFailed({ message: error?.message }));
//   }
// };

const logoutSaga = function* logoutWorkerSaga({ payload }) {
  try {
    const response = yield call(apiService.logout, payload);
    if (response) {
      yield put(logoutSuccess(response));
    } else {
      yield put(logoutFailed(response));
    }
  } catch (error) {
    yield put(logoutFailed({ message: error?.message }));
  }
};

export function* watchAuthSaga() {
  yield all([
    takeEvery(refreshTokenRequest.type, refreshTokenSaga),
    //takeEvery(loginrequest.type, loginSaga),
    takeEvery(logoutRequest.type, logoutSaga),
  ]);
}
