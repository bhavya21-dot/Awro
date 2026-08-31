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
    state.pendingCartItem = {
      requestItem: action.payload?.request?.items?.[0] || null,
      product: action.payload?.product || null,
    };
  },
  addToCartSuccess: (state, action) => {
    const response = action.payload?.response || {};
    const responseItem = response?.data || {};
    const pendingItem = state.pendingCartItem || {};
    const requestedItem = pendingItem.requestItem || {};
    const product = pendingItem.product || {};

    state.cartRes = {
      status: CONSTANTS.RESPONSE.SUCCESS,
      response: response,
    };

    const foodId = requestedItem.foodId ?? responseItem.foodId ?? product.id;
    const increment = Number(requestedItem.itemCount) || 1;

    state.pendingCartItem = null;
    state.cartId = response?.data?.cartId;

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
        foodId: foodId,
        food_item: responseItem.food_item || product,
        price: responseItem.price ?? requestedItem.price ?? product.price,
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
  addToCartReset: state => {
    state.cartRes = null;
  },

  // --------------- Get Cart Items ---------------

  getCartItemsRequest: state => {
    state.getCartRes = { status: CONSTANTS.RESPONSE.NULL, response: null };
  },
  getCartItemsSuccess: (state, action) => {
    const response = action.payload;

    const cartItems = response?.data?.cart_items;

    state.getCartRes = {
      status: CONSTANTS.RESPONSE.SUCCESS,
      response: response,
    };

    state.cartItems = cartItems;
    state.cartId = response?.data?.id || cartItems[0]?.cartId;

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
  getCartReset: state => {
    state.getCartRes = null;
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
    state.cartItems = [];
    state.cartId = null;
    state.cartLoaded = false;
  },
  createOrderFailed: (state, action) => {
    state.createOrderRes = {
      status: CONSTANTS.RESPONSE.FAILED,
      response: action.payload,
    };
  },
  resetRes: state => {
    state.createOrderRes = null;
  },

  // -------------- Get Orders List ---------------

  getOrdersRequest: state => {
    state.getOrderRes = {
      status: CONSTANTS.RESPONSE.NULL,
      response: null,
    };
  },
  getOrdersSuccess: (state, action) => {
    state.getOrderRes = {
      status: CONSTANTS.RESPONSE.SUCCESS,
      response: action.payload,
    };
  },
  getOrdersFailed: (state, action) => {
    state.getOrderRes = {
      status: CONSTANTS.RESPONSE.FAILED,
      response: action.payload,
    };
  },

  // --------------- Get Order Details ---------------

  getOrderDetailsRequest: state => {
    state.orderDetailRes = {
      status: CONSTANTS.RESPONSE.NULL,
      response: null,
    };
  },
  getOrderDetailsSuccess: (state, action) => {
    state.orderDetailRes = {
      status: CONSTANTS.RESPONSE.SUCCESS,
      response: action.payload,
    };
  },
  getOrderDetailsFailed: (state, action) => {
    state.orderDetailRes = {
      status: CONSTANTS.RESPONSE.FAILED,
      response: action.payload,
    };
  },
};

export const ProductReducer = { ...productReducer };
