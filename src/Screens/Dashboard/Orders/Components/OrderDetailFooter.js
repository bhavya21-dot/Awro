import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { COLORS, METRICS, Typography } from '../../../../Config/AppStyling';
import { i18nKey } from '../../../../i18n/locales/keys';

const OrderDetailFooter = ({ orderItems, t, locationString, date, time }) => {
  return (
    <View style={styles.footerContainer}>
      <View style={styles.divider} />

      <View style={styles.sectionHeader}>
        <Text style={styles.headerTitle}>{t(i18nKey.TITLES.SUMMARY)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>{t(i18nKey.LABELS.PRODUCTTOTAL)}</Text>
        <Text style={styles.value}>${orderItems?.amount}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>{t(i18nKey.TITLES.DELIVERYCHARGE)}</Text>
        <Text style={styles.value}>${orderItems?.deliveryCharge}</Text>
      </View>

      <View style={styles.paddedDivider}>
        <View style={styles.divider} />
      </View>

      <View style={styles.row}>
        <Text style={styles.totalLabel}>{t(i18nKey.TITLES.TOTAL)}</Text>
        <Text style={styles.totalValue}>${orderItems?.totalAmount}</Text>
      </View>

      <View style={styles.dashedDivider} />

      <View style={styles.sectionHeader}>
        <Text style={styles.headerTitle}>{t(i18nKey.TITLES.ODERDETAIL)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>{t(i18nKey.LABELS.ORDERID)}</Text>
        <Text style={styles.value}>#{orderItems?.orderNumber}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>{t(i18nKey.LABELS.ADDRESS)}</Text>
        <Text style={[styles.value, styles.addressText]}>{locationString}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>{t(i18nKey.LABELS.ORDERTIME)}</Text>
        <Text style={styles.value}>
          {date}, {time}{' '}
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.sectionHeader}>
        <Text style={styles.headerTitle}>{t(i18nKey.TITLES.NOTE)}</Text>
      </View>
      <Text style={styles.noteText}>{orderItems?.deliveryNote}</Text>
    </View>
  );
};

export default OrderDetailFooter;

const styles = StyleSheet.create({
  footerContainer: {
    marginTop: METRICS.s(8),
  },
  sectionHeader: {
    marginBottom: METRICS.s(12),
    paddingHorizontal: METRICS.s(16),
  },
  headerTitle: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.Bold,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: METRICS.s(10),
    alignItems: 'flex-start',
    paddingHorizontal: METRICS.s(16),
  },
  label: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    opacity: 0.9,
  },
  value: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.Bold,
  },
  totalLabel: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.Bold,
  },
  totalValue: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.Bold,
  },
  addressText: {
    flex: 1,
    textAlign: 'right',
    marginLeft: METRICS.s(20),
  },
  noteText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    opacity: 0.8,
    paddingHorizontal: METRICS.s(16),
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: COLORS.WHITE,
    marginVertical: METRICS.s(16),
  },
  paddedDivider: {
    paddingHorizontal: METRICS.s(16),
  },
  dashedDivider: {
    borderWidth: 0.8,
    borderColor: COLORS.WHITE,
    borderStyle: 'dashed',
    marginVertical: METRICS.s(14),
  },
});
