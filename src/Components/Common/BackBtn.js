import { StyleSheet, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { goBack } from '../../Helpers/Navigation';
import { METRICS } from '../../Config/AppStyling';
import { ICONS } from '../../Config';

const BackBtn = () => {
  return (
    <TouchableOpacity onPress={goBack}>
      <Image source={ICONS.BACK} style={styles.image} resizeMode="contain" />
    </TouchableOpacity>
  );
};

export default BackBtn;

const styles = StyleSheet.create({
  image: {
    width: METRICS.s(24),
    height: METRICS.s(24),
  },
});
