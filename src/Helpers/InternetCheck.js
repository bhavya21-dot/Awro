import NetInfo from '@react-native-community/netinfo';

export const InternetCheck = async () => {
  const state = await NetInfo.fetch();

  if (__DEV__) {
    return state.isConnected;
  }
  if (state.isInternetReachable === null) {
    return state.isConnected;
  }
  return state.isInternetReachable;
};
