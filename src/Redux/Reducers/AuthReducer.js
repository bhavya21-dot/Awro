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
    state.userToken = action.payload?.userToken;
  },
  loginFailed: (state, action) => {
    state.loginRes = { status: 'FAILED', response: action.payload };
  },
  setToken: (state, action) => {
    state.userToken = action.payload;
  },
};

export const AuthReducer = { ...authReducer };
