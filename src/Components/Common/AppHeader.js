import { StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';
import { ICONS } from '../../Config';
import { METRICS } from '../../Config/AppStyling';
const AppHeader = () => {
  return (
    <View style={styles.container}>
      <Image source={ICONS.HEADERLOGO} resizeMode="contain" />
      <View style={styles.right}>
        <Image source={ICONS.NOTIFICATIONICON} resizeMode="contain" />
      </View>
    </View>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    height: METRICS.s(46),
    //marginBottom: 50,
  },
  right: {
    position: 'absolute',
    right: 16,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
