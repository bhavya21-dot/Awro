import { CONSTANTS } from '../../Config';

const productReducer = {
  // --------------- Get Home Products ---------------

  getProductRequest: state => {
    state.getProductRes = { status: CONSTANTS.RESPONSE.NULL, response: null };
  },
  getProductSuccess: (state, action) => {
    state.getProductRes = {
      status: CONSTANTS.RESPONSE.SUCCESS,
      response: action.payload,
    };
    state.products = action?.payload?.data;
  },
  getProductFailed: (state, action) => {
    state.getProductRes = {
      status: CONSTANTS.RESPONSE.FAILED,
      response: action.payload,
    };
  },

  // --------------- Add To Cart ---------------

  addToCartRequest: (state, action) => {
    state.cartRes = { status: CONSTANTS.RESPONSE.NULL, response: null };
    state.pendingCartItem = action.payload?.items?.[0] || null;
  },
  addToCartSuccess: (state, action) => {
    state.cartRes = {
      status: CONSTANTS.RESPONSE.SUCCESS,
      response: action.payload,
    };

    const responseItem = action.payload?.data || {};
    const requestedItem = state.pendingCartItem || {};

    const foodId = responseItem.foodId ?? requestedItem.foodId;
    const increment = Number(requestedItem.itemCount) || 1;

    state.pendingCartItem = null;

    if (foodId == null) {
      return;
    }

    const existingItem = state.cartItems.find(
      item => String(item.foodId) === String(foodId),
    );

    if (existingItem) {
      const currentQty = Number(
        existingItem.quantity ?? existingItem.itemCount ?? 0,
      );
      const newQuantity = currentQty + increment;

      existingItem.quantity = newQuantity;
      existingItem.itemCount = newQuantity;
    } else {
      state.cartItems.push({
        ...requestedItem,
        ...responseItem,
        foodId,
        quantity: increment,
        itemCount: increment,
      });
    }
  },
  addToCartFailed: (state, action) => {
    state.cartRes = {
      status: CONSTANTS.RESPONSE.FAILED,
      response: action.payload,
    };
  },
  resetCart: state => {
    state.cartRes = null;
    state.cartItems = [];
    state.createOrderRes = null;
    state.pendingCartItem = null;
    state.cartLoaded = false;
  },

  // --------------- Get Cart Items ---------------

  getCartItemsRequest: state => {
    state.getCartRes = { status: CONSTANTS.RESPONSE.NULL, response: null };
  },
  getCartItemsSuccess: (state, action) => {
    const cartItems = action.payload?.data?.cart_items || [];
    console.log('Cart Items in reducer: ', cartItems);

    state.getCartRes = {
      status: CONSTANTS.RESPONSE.SUCCESS,
      response: action.payload,
    };
    state.cartItems = cartItems;
    state.cartId = cartItems[0]?.cartId || action.payload?.data?.id;
    state.cartLoaded = true;
  },
  updateCartItemQuantity: (state, action) => {
    const { foodId, quantity } = action.payload;
    const item = state.cartItems.find(
      cartItem => String(cartItem.foodId) === String(foodId),
    );

    if (item) {
      item.quantity = quantity;
      item.itemCount = quantity;
    }
  },
  getCartItemsFailed: (state, action) => {
    state.getCartRes = {
      status: CONSTANTS.RESPONSE.FAILED,
      response: action.payload,
    };
  },

  // --------------- Get Coupons ---------------

  getCouponsRequest: state => {
    state.couponRes = { status: CONSTANTS.RESPONSE.NULL, response: null };
  },
  getCouponsSuccess: (state, action) => {
    state.couponRes = {
      status: CONSTANTS.RESPONSE.SUCCESS,
      response: action.payload,
    };
  },
  getCouponsFailed: (state, action) => {
    state.couponRes = {
      status: CONSTANTS.RESPONSE.FAILED,
      response: action.payload,
    };
  },

  // --------------- Apply Coupon ---------------

  applyCouponRequest: state => {
    state.applyCoupRes = { status: CONSTANTS.RESPONSE.NULL, response: null };
  },
  applyCouponSuccess: (state, action) => {
    state.applyCoupRes = {
      status: CONSTANTS.RESPONSE.SUCCESS,
      response: action.payload,
    };
  },
  applyCouponFailed: (state, action) => {
    state.applyCoupRes = {
      status: CONSTANTS.RESPONSE.FAILED,
      response: action.payload,
    };
  },
  setCouponData: (state, action) => {
    state.couponData = action.payload;
  },

  // --------------- Get Location ---------------

  getLocationRequest: state => {
    state.locationRes = { status: CONSTANTS.RESPONSE.NULL, response: null };
  },
  getLocationSuccess: (state, action) => {
    state.locationRes = {
      status: CONSTANTS.RESPONSE.SUCCESS,
      response: action.payload,
    };
  },
  getLocationFailed: (state, action) => {
    state.locationRes = {
      status: CONSTANTS.RESPONSE.FAILED,
      response: action.payload,
    };
  },

  // ------------ Create Order ---------------

  createOrderRequest: state => {
    state.createOrderRes = { status: CONSTANTS.RESPONSE.NULL, response: null };
  },
  createOrderSuccess: (state, action) => {
    state.createOrderRes = {
      status: CONSTANTS.RESPONSE.SUCCESS,
      response: action.payload,
    };
  },
  createOrderFailed: (state, action) => {
    state.createOrderRes = {
      status: CONSTANTS.RESPONSE.FAILED,
      response: action.payload,
    };
  },
};

export const ProductReducer = { ...productReducer };
