import {
  StyleSheet,
  Text,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import { CONSTANTS, ICONS } from '../../Config';
import { METRICS, COLORS, Typography } from '../../Config/AppStyling';

const CounterBtn = ({ onPress, increase }) => {
  return (
    <ImageBackground source={ICONS.BUTTONBG} resizeMode="cover">
      <TouchableOpacity
        style={styles.counterButton}
        activeOpacity={0.8}
        onPress={onPress}
      >
        <Text style={styles.counterSymbol}>
          {increase ? CONSTANTS.COUNTER.PLUS : CONSTANTS.COUNTER.MINUS}
        </Text>
      </TouchableOpacity>
    </ImageBackground>
  );
};

export default CounterBtn;

const styles = StyleSheet.create({
  counterButton: {
    width: METRICS.s(20),
    height: METRICS.s(20),
    borderRadius: METRICS.s(10),
    elevation: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: METRICS.s(8),
    shadowOpacity: 0.4,
    borderColor: COLORS.BLACK,
    borderWidth: StyleSheet.hairlineWidth,
  },
  counterSymbol: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs20,
    fontFamily: Typography.fontFamily.Primary.Bold,
    lineHeight: METRICS.ms(22),
  },
});
// () => updateQuantity(quantity + 1)
