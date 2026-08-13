import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import React from 'react';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { ICONS } from '../../Config';

const Button = ({ text, onPress, style, btnHeight, disabled }) => {
  return (
    <ImageBackground
      source={ICONS.BUTTONBG}
      resizeMode="cover"
      style={[styles.loginButton, style]}
    >
      <TouchableOpacity
        style={disabled && styles.disabledBtn}
        onPress={onPress}
        activeOpacity={0.8}
        disabled={disabled}
      >
        {disabled ? (
          <View style={styles.disabledBtn}>
            <Text style={styles.disabledText}>{text}</Text>
          </View>
        ) : (
          <View style={[styles.loginGradient, btnHeight]}>
            <Text style={styles.loginText}>{text}</Text>
          </View>
        )}
      </TouchableOpacity>
    </ImageBackground>
  );
};

export default Button;

const styles = StyleSheet.create({
  loginButton: {
    width: '100%',
    overflow: 'hidden',
    borderRadius: METRICS.s(22),
    marginBottom: METRICS.s(16),
    backgroundColor: COLORS.ACCENT,
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: METRICS.s(8),
    shadowOpacity: 0.6,
    borderColor: COLORS.BLACK,
    borderWidth: StyleSheet.hairlineWidth,
  },
  loginText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    alignSelf: 'center',
  },
  loginGradient: {
    height: METRICS.s(55),
    paddingVertical: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledBtn: {
    overflow: 'hidden',
    paddingVertical: 1,
    height: METRICS.s(55),
    backgroundColor: COLORS.GRAY_900,
    borderRadius: METRICS.s(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    color: COLORS.WHITE,
    alignSelf: 'center',
  },
});
