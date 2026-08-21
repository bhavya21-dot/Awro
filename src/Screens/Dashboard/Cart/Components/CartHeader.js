import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import React, { memo } from 'react';
import { i18nKey } from '../../../../i18n/locales/keys';
import { METRICS, COLORS, Typography } from '../../../../Config/AppStyling';
import { ICONS } from '../../../../Config';

const CartHeader = ({ quantity, setQuantity, t, onApply }) => {
  return (
    <View>
      <Text style={styles.sectionLabel}>
        {t(i18nKey.TEXTS.SELECTQUANTITYFORALL)}
      </Text>
      <View style={styles.quantityRow}>
        <TextInput
          style={styles.quantityInput}
          placeholder={t(i18nKey.PLACEHOLDERS.ENTERQUANTITY)}
          placeholderTextColor={COLORS.WHITE}
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="numeric"
        />
        <ImageBackground
          source={ICONS.BUTTONBG}
          resizeMode="cover"
          style={styles.applyBtn}
        >
          <TouchableOpacity onPress={onApply}>
            <Text style={styles.applyText}>{t(i18nKey.BUTTONS.APPLY)}</Text>
          </TouchableOpacity>
        </ImageBackground>
      </View>
    </View>
  );
};

export default memo(CartHeader);

const styles = StyleSheet.create({
  sectionLabel: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs11,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    letterSpacing: 0.5,
    marginTop: METRICS.s(12),
    marginBottom: METRICS.s(8),
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: METRICS.s(16),
    gap: METRICS.s(10),
  },
  quantityInput: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.WHITE,
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    paddingVertical: METRICS.s(6),
  },
  applyBtn: {
    overflow: 'hidden',
    backgroundColor: COLORS.APPLY_BTN,
    paddingHorizontal: METRICS.s(20),
    paddingVertical: METRICS.s(8),
    borderRadius: METRICS.ms(20),
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: METRICS.s(8),
    shadowOpacity: 0.6,
    borderColor: COLORS.BLACK,
    borderWidth: StyleSheet.hairlineWidth,
  },
  applyText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs12,
    fontFamily: Typography.fontFamily.Primary.Medium,
  },
});
