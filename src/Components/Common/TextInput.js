import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import React from 'react';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { ICONS } from '../../Config';

const Input = ({
  label,
  style,
  placeholder,
  placeholderTextColor,
  value,
  onChangeText,
  keyboardType,
  autoCapitalize,
  secureTextEntry,
  multiline = 5,
  ref,
  onSubmitEditing,
  autoFocus = false,
  returnKeyType,
  iconName,
  showError,
  errorStyle,
  errorMsg,
  inputStyle,
  isPassword,
  passwordVisible,
  setPasswordVisible,
  ...props
}) => {
  return (
    <View style={styles.inputContainer}>
      {label && (
        <View style={styles.labelRow}>
          <Text style={styles.inputLabel}>{label}</Text>
        </View>
      )}
      <View style={[styles.inputRow, showError && styles.errorInput]}>
        {iconName && (
          <Image source={iconName} resizeMode="contain" style={styles.icon} />
        )}

        <TextInput
          style={[styles.textInput, inputStyle]}
          placeholder={placeholder}
          placeholderTextColor={COLORS.PLACEHOLDER}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          autoCapitalize="none"
          secureTextEntry={isPassword && !passwordVisible ? true : false}
          multiline={false}
          numberOfLines={5}
          ref={ref}
          onSubmitEditing={onSubmitEditing}
          autoFocus={autoFocus}
          returnKeyType={returnKeyType}
          {...props}
        />
        {isPassword && (
          <TouchableOpacity
            onPress={() => setPasswordVisible(!passwordVisible)}
          >
            <Image
              source={passwordVisible ? ICONS.EYEON : ICONS.EYEOFF}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
        {showError && (
          <Text style={[styles.errorText, errorStyle]}>{errorMsg}</Text>
        )}
      </View>
    </View>
  );
};

export default Input;

const styles = StyleSheet.create({
  textInput: {
    flex: 1,
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    color: COLORS.WHITE,
    paddingVertical: METRICS.s(2),
  },
  inputLabel: {
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.Medium,
    color: COLORS.WHITE,
    marginBottom: METRICS.s(16),
    marginTop: METRICS.s(6),
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.WHITE,
    paddingBottom: METRICS.s(4),
    marginBottom: METRICS.s(22),
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    height: METRICS.s(18),
    width: METRICS.s(18),
    marginRight: METRICS.s(9),
  },
  errorText: {
    color: COLORS.RED,
    fontSize: 12,
    marginTop: METRICS.s(-18),
    marginBottom: METRICS.s(15),
  },
});
