import { storage } from '../../Helpers/Storage';

export const reduxStorage = {
  setItem: (key, value) => {
    storage.set(key, value);
  },
  getItem: key => {
    const value = storage.getString(key);
    return value;
  },
  removeItem: key => {
    storage.remove(key);
  },
};
