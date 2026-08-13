import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const CouponCard = ({ item, onPress, applied = false }) => {
  const { t } = useTranslation();
  return (
    <View style={styles.container}>
      <View style={styles.accentBar} />

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title} numberOfLines={1}>
            {item?.title}
          </Text>

          <TouchableOpacity
            onPress={onPress}
            disabled={applied}
            style={styles.applyButton}
          >
            <Text
              style={[styles.applyText, applied && styles.applyTextDisabled]}
            >
              {applied ? t(i18nKey.BUTTONS.APPLIED) : t(i18nKey.BUTTONS.APPLY)}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.savingsText} numberOfLines={1}>
          Save ${item?.discountValue} with this coupon
        </Text>

        <View style={styles.divider} />

        <Text style={styles.description} numberOfLines={2}>
          {item?.description || 'Description Not Available'}
        </Text>
      </View>
    </View>
  );
};

export default CouponCard;

const styles = StyleSheet.create({
  container: {
    height: METRICS.s(128),
    flexDirection: 'row',
    backgroundColor: COLORS.WHITE_OPAC26,
    borderRadius: METRICS.ms(22),
    overflow: 'hidden',
    marginBottom: METRICS.s(6),
  },
  accentBar: {
    width: METRICS.s(18),
    backgroundColor: COLORS.ACCENT,
  },
  content: {
    flex: 1,
    paddingVertical: METRICS.s(19),
    paddingHorizontal: METRICS.s(16),
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    flex: 1,
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs15,
    fontFamily: Typography.fontFamily.Primary.Bold,
    letterSpacing: 0.3,
    marginRight: METRICS.s(12),
  },

  applyButton: {
    borderWidth: 1,
    borderColor: COLORS.ACCENT,
    borderRadius: 6,
    paddingVertical: METRICS.s(3),
    paddingHorizontal: METRICS.s(16),
  },
  applyButtonDisabled: {
    borderColor: COLORS.GREEN,
    backgroundColor: COLORS.GREEN_DARK,
  },
  applyText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs12,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },
  applyTextDisabled: {
    color: COLORS.GRAY_350,
  },

  savingsText: {
    color: COLORS.GREEN,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.Medium,
    marginTop: METRICS.s(8),
  },

  divider: {
    height: 0.8,
    backgroundColor: COLORS.WHITE,
    marginTop: METRICS.s(16),
    marginBottom: METRICS.s(14),
  },

  description: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.Medium,
  },
});
