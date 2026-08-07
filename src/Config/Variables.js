import { BASE_URL_DEV, IP } from '@env';

//console.log(BASE_URL_DEV, IP);

let mode = 'development'; //developemnt || production

const development = {
  BASE_URL: BASE_URL_DEV,
  IS_TEST_DATA: '1',
};

const production = {};

let usedMode = mode === 'development' ? development : production;
export const VARIABLES = {
  BASE_URL: usedMode.BASE_URL,
  IP: IP,
};
