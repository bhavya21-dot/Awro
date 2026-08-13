const authReducer = {
  // --------------- Refresh Token ---------------

  refreshTokenRequest: state => {
    state.refreshRes = { status: 'NULL', response: null };
  },
  refreshTokenSuccess: (state, action) => {
    state.refreshRes = { status: 'SUCCESS', response: action.payload };
  },
  refreshTokenFailed: (state, action) => {
    state.refreshRes = { status: 'FAILED', response: action.payload };
  },

  // --------------- Login ---------------

  loginrequest: state => {
    state.loginRes = { status: 'NULL', response: null };
  },
  loginSuccess: (state, action) => {
    state.loginRes = { status: 'SUCCESS', response: action.payload };
  },
  loginFailed: (state, action) => {
    state.loginRes = { status: 'FAILED', response: action.payload };
  },
  setToken: (state, action) => {
    state.userToken = action.payload;
  },

  // --------------- Logout ---------------

  logoutRequest: state => {
    state.logoutRes = { status: 'NULL', response: null };
  },
  logoutSuccess: (state, action) => {
    state.logoutRes = { status: 'SUCCESS', response: action.payload };
  },
  logoutFailed: (state, action) => {
    state.logoutRes = { status: 'FAILED', response: action.payload };
  },
  logout: state => {
    state.userToken = null;
    state.logoutRes = { status: 'NULL', response: null };
  },
};

export const AuthReducer = { ...authReducer };
