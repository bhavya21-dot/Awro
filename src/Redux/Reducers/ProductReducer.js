const productReducer = {
  // --------------- Get Home Products ---------------

  getProductRequest: state => {
    state.getProductRes = { status: 'NULL', response: null };
  },
  getProductSuccess: (state, action) => {
    state.getProductRes = { status: 'SUCCESS', response: action.payload };
    state.products = action?.payload?.data;
  },
  getProductFailed: (state, action) => {
    state.getProductRes = { status: 'FAILED', response: action.payload };
  },

  // --------------- Add To Cart ---------------

  addToCartRequest: state => {
    state.cartRes = { status: 'NULL', response: null };
  },
  addToCartSuccess: (state, action) => {
    state.cartRes = { status: 'SUCCESS', response: action.payload };
  },
  addToCartFailed: (state, action) => {
    state.cartRes = { status: 'FAILED', response: action.payload };
  },
  resetCart: state => {
    state.cartRes = null;
  },

  // --------------- Get Cart Items ---------------

  getCartItemsRequest: state => {
    state.getCartRes = { status: 'NULL', response: null };
  },
  getCartItemsSuccess: (state, action) => {
    state.getCartRes = { status: 'SUCCESS', response: action.payload };
  },
  getCartItemsFailed: (state, action) => {
    state.getCartRes = { status: 'FAILED', response: action.payload };
  },
};

export const ProductReducer = { ...productReducer };
