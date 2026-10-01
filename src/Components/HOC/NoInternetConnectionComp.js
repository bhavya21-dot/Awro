import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { InternetCheck } from '../../Helpers';

export const NoInternetConnectionComp = ({
  isConnected = true,
  reloadPage = () => {},
  style = {},
}) => {
  const isInternetConnected = async () => {
    const isConnected = await InternetCheck();
    if (isConnected) {
      reloadPage();
    }
  };

  if (isConnected) return null;
  return (
    <View>
      <Text>NoInternetConnectionComp</Text>
    </View>
  );
};

const styles = StyleSheet.create({});
