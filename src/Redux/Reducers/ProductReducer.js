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
    state.cartItems = [
      ...(state.cartItems || []),
      ...(action.payload?.data ? [action.payload.data] : []),
    ];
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
    state.cartId = action.payload.data?.cart_items[0]?.cartId;
  },
  getCartItemsFailed: (state, action) => {
    state.getCartRes = { status: 'FAILED', response: action.payload };
  },

  // --------------- Get Coupons ---------------

  getCouponsRequest: state => {
    state.couponRes = { status: 'NULL', response: null };
  },
  getCouponsSuccess: (state, action) => {
    state.couponRes = { status: 'SUCCESS', response: action.payload };
  },
  getCouponsFailed: (state, action) => {
    state.couponRes = { status: 'FAILED', response: action.payload };
  },

  // --------------- Apply Coupon ---------------

  applyCouponRequest: state => {
    state.applyCoupRes = { status: 'NULL', response: null };
  },
  applyCouponSuccess: (state, action) => {
    state.applyCoupRes = { status: 'SUCCESS', response: action.payload };
  },
  applyCouponFailed: (state, action) => {
    state.applyCoupRes = { status: 'FAILED', response: action.payload };
  },
  setCouponData: (state, action) => {
    state.couponData = action.payload;
  },

  // --------------- Get Location ---------------

  getLocationRequest: state => {
    state.locationRes = { status: 'NULL', response: null };
  },
  getLocationSuccess: (state, action) => {
    state.locationRes = { status: 'SUCCESS', response: action.payload };
  },
  getLocationFailed: (state, action) => {
    state.locationRes = { status: 'FAILED', response: action.payload };
  },

  // ------------ Create Order ---------------

  createOrderRequest: state => {
    state.createOrderRes = { status: 'NULL', response: null };
  },
  createOrderSuccess: (state, action) => {
    state.createOrderRes = { status: 'SUCCESS', response: action.payload };
  },
  createOrderFailed: (state, action) => {
    state.createOrderRes = { status: 'FAILED', response: action.payload };
  },
};

export const ProductReducer = { ...productReducer };
