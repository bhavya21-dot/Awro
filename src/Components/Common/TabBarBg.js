import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { METRICS } from '../../Config/AppStyling';
import { ICONS } from '../../Config';

const TabBarBg = () => {
  return (
    <View style={styles.container}>
      <Image
        source={ICONS.TABBARBG}
        resizeMode="contain"
        style={styles.image}
      />
    </View>
  );
};

export default TabBarBg;

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    width: METRICS.screenWidth,
    height: METRICS.s(100),
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
