import { CONSTANTS } from '../../Config';

const authReducer = {
  // --------------- Refresh Token ---------------

  refreshTokenRequest: state => {
    state.refreshRes = { status: CONSTANTS.RESPONSE.NULL, response: null };
  },
  refreshTokenSuccess: (state, action) => {
    state.refreshRes = {
      status: CONSTANTS.RESPONSE.SUCCESS,
      response: action.payload,
    };
  },
  refreshTokenFailed: (state, action) => {
    state.refreshRes = {
      status: CONSTANTS.RESPONSE.FAILED,
      response: action.payload,
    };
  },

  // --------------- Login ---------------

  // loginrequest: state => {
  //   state.loginRes = { status: CONSTANTS.RESPONSE.NULL, response: null };
  // },
  // loginSuccess: (state, action) => {
  //   state.loginRes = {
  //     status: CONSTANTS.RESPONSE.SUCCESS,
  //     response: action.payload,
  //   };
  // },
  // loginFailed: (state, action) => {
  //   state.loginRes = {
  //     status: CONSTANTS.RESPONSE.FAILED,
  //     response: action.payload,
  //   };
  // },
  setToken: (state, action) => {
    state.userToken = action.payload;
  },

  // --------------- Logout ---------------

  logoutRequest: state => {
    state.logoutRes = { status: CONSTANTS.RESPONSE.NULL, response: null };
  },
  logoutSuccess: (state, action) => {
    state.logoutRes = {
      status: CONSTANTS.RESPONSE.SUCCESS,
      response: action.payload,
    };
  },
  logoutFailed: (state, action) => {
    state.logoutRes = {
      status: CONSTANTS.RESPONSE.FAILED,
      response: action.payload,
    };
  },
  logout: state => {
    state.userToken = null;
    state.logoutRes = { status: CONSTANTS.RESPONSE.NULL, response: null };
  },
};

export const AuthReducer = { ...authReducer };
