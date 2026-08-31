import { VARIABLES } from '../../Config';
import axios from 'axios';
import { GLOBAL } from '../../Helpers/Global';
import store from '../store';
import { logout } from '../Slices/AuthSlice';
import { reduxStorage } from '../Storage';

const BASE_URL_DEV = VARIABLES.BASE_URL;
const IP = VARIABLES.IP;
// console.log('Refresh: ', token);
// console.log('User: ', userToken);

const apiClient = axios.create({
  baseURL: BASE_URL_DEV,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    deviceToken: '123456',
    deviceType: '1',
    appVersion: '1.0.0',
    osVersion: '15',
    ipAddress: IP,
    isTestData: '1',
  },
});

// apiClient.interceptors.request.use(
//   config => {
//     console.log('--- REQUEST SENT BY APP ---');
//     console.log('Headers:', JSON.stringify(config.headers, null, 2));
//     console.log('Body:', JSON.stringify(config.data, null, 2));

//     if (config.data && config.data._parts) {
//       console.log('Form Data is being sent:');
//       config.data._parts.forEach(([key, value]) => {
//         console.log(key, '=>', JSON.stringify(value));
//       });
//     }

//     return config;
//   },
//   error => Promise.reject(error),
// );

let isLoggingOut = false;

apiClient.interceptors.response.use(
  response => response,
  async error => {
    if (error.response?.status === 401) {
      isLoggingOut = true;
      GLOBAL.userToken = null;
      store.dispatch(logout());
      await reduxStorage.removeItem('user-token');
      isLoggingOut = false;
    }
    return Promise.reject(error);
  },
);

export const API = {
  REFRESHTOKEN: '/auth/refresh-token?platform=postman',
  LOGIN: '/auth/login',
  GETPRODUCTS: '/product/list?page=1&limit=10',
  ADDTOCART: '/cart/add-to-cart-v2',
  GETCARTITEMS: '/cart/cart-items-v2',
  GETCOUPONS: '/coupon/list',
  GETORDERS: '/order/get-orders-v2',
  GETORDERDETAILS: '/order/details-v2',
  APPLYCOUPON: '/coupon/apply',
  GETLOCATION: '/order/locations',
  CREATEORDER: '/order/create-order',
  LOGOUT: '/auth/logout',
};

export const apiService = {
  refreshToken() {
    return apiClient
      .get(API.REFRESHTOKEN)
      .then(response => response?.data)
      .catch(error => {
        console.log('Error while getting refresh token: ', error);
        throw error;
      });
  },
  login(params) {
    // console.log('Sending Login Payload:', JSON.stringify(params, null, 2));
    // console.log('Token: ', token);
    return apiClient
      .post(API.LOGIN, params, {
        headers: {
          Authorization: `Bearer ${GLOBAL.refreshToken}`,
        },
      })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error while logging in: ', error?.response?.data);
        throw error;
      });
  },
  getProducts() {
    return apiClient
      .get(API.GETPRODUCTS, {
        headers: {
          Authorization: `Bearer ${GLOBAL.userToken}`,
        },
      })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error while fetching home products: ', error);
        throw error;
      });
  },
  addToCart(params) {
    return apiClient
      .post(API.ADDTOCART, params, {
        headers: {
          Authorization: `Bearer ${GLOBAL.userToken}`,
        },
      })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error while adding item to cart: ', error);
        throw error;
      });
  },
  getCartItems() {
    return apiClient
      .get(API.GETCARTITEMS, {
        headers: {
          Authorization: `Bearer ${GLOBAL.userToken}`,
        },
      })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error while getting cart items: ', error);
        throw error;
      });
  },
  getCoupons() {
    return apiClient
      .get(API.GETCOUPONS, {
        headers: {
          Authorization: `Bearer ${GLOBAL.userToken}`,
        },
      })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error while getting coupons: ', error);
        throw error;
      });
  },
  applyCoupon(params) {
    return apiClient
      .post(API.APPLYCOUPON, params, {
        headers: {
          Authorization: `Bearer ${GLOBAL.userToken}`,
        },
      })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error while applying coupon: ', error);
        throw error;
      });
  },
  getLocation() {
    return apiClient
      .get(API.GETLOCATION, {
        headers: {
          Authorization: `Bearer ${GLOBAL.userToken}`,
        },
      })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error while fetching location: ', error);
        throw error;
      });
  },
  createOrder(params) {
    return apiClient
      .post(API.CREATEORDER, params, {
        headers: {
          Authorization: `Bearer ${GLOBAL.userToken}`,
        },
      })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error while creating order: ', error);
        throw error;
      });
  },
  logout(params) {
    return apiClient.post(API.LOGOUT, params, {
      headers: {
        Authorization: `Bearer ${GLOBAL.userToken}`,
      },
    });
  },
  getOrders() {
    const past = GLOBAL.isPast;
    return apiClient
      .get(API.GETORDERS, {
        headers: {
          Authorization: `Bearer ${GLOBAL.userToken}`,
        },
        params: {
          type: past ? 'past' : 'current',
          page: 1,
          limit: 10,
        },
      })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error while getting orders: ', error);
        throw error;
      });
  },
  getOrderDetails() {
    return apiClient
      .get(API.GETORDERDETAILS, {
        headers: {
          Authorization: `Bearer ${GLOBAL.userToken}`,
        },
        params: {
          orderId: GLOBAL.orderId,
        },
      })
      .then(response => response?.data)
      .catch(error => {
        console.log('Error while getting order details: ', error);
        throw error;
      });
  },
};
