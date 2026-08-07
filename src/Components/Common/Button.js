import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { memo } from 'react';
import { COLORS } from '../../Config/AppStyling';

const Button = ({ text, onPress, style, btnHeight, disabled }) => {
  return (
    <TouchableOpacity
      style={[disabled ? styles.disabledBtn : styles.loginButton, style]}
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
  );
};

export default Button;

const styles = StyleSheet.create({
  loginButton: {
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 18,
    backgroundColor: '#cf9f2f',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    shadowOpacity: 0.5,
    borderColor: '#000',
    borderWidth: StyleSheet.hairlineWidth,
  },
  loginText: {
    color: COLORS.WHITE,
    fontSize: 16,
    //fontFamily: Typography.fontFamily.Primary.SemiBold,
    alignSelf: 'center',
  },
  loginGradient: {
    height: 60,
    paddingVertical: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledBtn: {
    overflow: 'hidden',
    paddingVertical: 1,
    height: 60,
    //backgroundColor: COLORS.GRAY_900,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledText: {
    color: COLORS.WHITE,
    fontSize: 16,
    //fontFamily: Typography.fontFamily.Primary.SemiBold,
    color: COLORS.WHITE,
    alignSelf: 'center',
  },
});
