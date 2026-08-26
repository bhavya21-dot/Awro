import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import React, { memo } from 'react';
import { METRICS, COLORS, Typography } from '../../../../Config/AppStyling';
import { ICONS, CONSTANTS } from '../../../../Config';
import { i18nKey } from '../../../../i18n/locales/keys';
import { navigate } from '../../../../Helpers/Navigation';

const CartFooter = ({
  t,
  couponData,
  onCouponRemove,
  dateString,
  timeString,
  onOpenDatePicker,
  onOpenTimePicker,
  onLocationPress,
  selectedLocation,
  locationString,
  note,
  setNote,
  total,
  deliveryCharge,
  appliedDiscount,
  finalTotal,
  onHintPress,
  showHint,
}) => {
  return (
    <View>
      <TouchableOpacity
        style={styles.couponRow}
        onPress={() => navigate(CONSTANTS.NAV.COUPON)}
      >
        <Text style={styles.couponText}>{t(i18nKey.TITLES.APPLYCOUPON)}</Text>
        <Image
          source={ICONS.RIGHTARROW}
          resizeMode="cover"
          style={styles.top}
        />
      </TouchableOpacity>

      {!couponData ? (
        <View style={styles.divider} />
      ) : (
        <View style={styles.couponRow}>
          <Image source={ICONS.PROMO} resizeMode="contain" />
          <Text style={styles.couponText} numberOfLines={2}>
            {t(i18nKey.TEXTS.SAVED, {
              price: appliedDiscount.toFixed(2),
              title: couponData?.title,
            })}
          </Text>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.applyButton}
            onPress={onCouponRemove}
          >
            <Text style={styles.applyText}>{t(i18nKey.BUTTONS.REMOVE)}</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.deliveryRow}>
        <Text style={styles.sectionTitle}>
          {t(i18nKey.TITLES.SCHEDULEDELIVERY)}
        </Text>
        <TouchableOpacity
          onPress={onHintPress}
          hitSlop={styles.hitSlop}
          activeOpacity={0.8}
        >
          <Image
            source={ICONS.INFO}
            resizeMode="cover"
            style={styles.infoIcon}
          />
        </TouchableOpacity>
        {showHint && (
          <TouchableOpacity
            style={styles.hintBox}
            onPress={onHintPress}
            activeOpacity={1}
          >
            <Text style={styles.hintText}>{t(i18nKey.HINT.DELIVERY)}</Text>
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.dateTimeRow}>
        <View style={styles.dateCol}>
          <Text style={styles.fieldLabel}>{t(i18nKey.TITLES.DATE)}</Text>
          <TouchableOpacity
            style={styles.fieldValue}
            onPress={onOpenDatePicker}
          >
            <Text
              style={[styles.fieldValueText, !dateString && styles.placeholder]}
            >
              {dateString || t(i18nKey.PLACEHOLDERS.DELIVERYDATE)}
            </Text>
          </TouchableOpacity>
          <View style={styles.fieldUnderline} />
        </View>

        <View style={styles.timeCol}>
          <Text style={styles.fieldLabel}>{t(i18nKey.TITLES.TIME)}</Text>
          <TouchableOpacity
            style={styles.fieldValue}
            onPress={onOpenTimePicker}
          >
            <Text
              style={[styles.fieldValueText, !timeString && styles.placeholder]}
            >
              {timeString || t(i18nKey.PLACEHOLDERS.DELIVERYTIME)}
            </Text>
          </TouchableOpacity>
          <View style={styles.fieldUnderline} />
        </View>
      </View>

      <Text style={styles.fieldLabel}>{t(i18nKey.TITLES.LOCATION)}</Text>
      <TouchableOpacity style={styles.locationRow} onPress={onLocationPress}>
        <Text
          style={[
            styles.fieldValueText,
            !selectedLocation && styles.placeholder,
          ]}
        >
          {locationString}
        </Text>
        <Image source={ICONS.DROPDOWN} resizeMode="contain" />
      </TouchableOpacity>
      <View style={styles.fieldUnderline} />

      <Text style={styles.fieldLabel}>{t(i18nKey.TITLES.NOTE)}</Text>
      <TextInput
        style={styles.fieldValueText}
        placeholder={t(i18nKey.PLACEHOLDERS.NOTES)}
        placeholderTextColor={COLORS.WHITE}
        value={note}
        onChangeText={setNote}
        returnKeyType="done"
      />
      <View style={styles.fieldUnderline} />

      <Text style={styles.sectionTitle}>{t(i18nKey.TITLES.SUMMARY)}</Text>
      <View style={styles.summaryRow}>
        <Text style={styles.sectionTitle}>{t(i18nKey.TITLES.PRICE)}</Text>
        <Text style={styles.sectionTitle}>${total.toFixed(2)}</Text>
      </View>

      <View style={styles.summaryRow}>
        <Text style={styles.sectionTitle}>
          {t(i18nKey.TITLES.DELIVERYCHARGE)}
        </Text>
        <Text style={styles.sectionTitle}>
          {deliveryCharge === 0
            ? t(i18nKey.TEXTS.FREE)
            : `$${deliveryCharge.toFixed(2)}`}
        </Text>
      </View>

      {couponData && (
        <View style={styles.summaryRow}>
          <Text style={styles.sectionTitle}>{t(i18nKey.TITLES.DISCOUNT)}</Text>
          <Text style={[styles.sectionTitle, styles.green]}>
            - ${appliedDiscount.toFixed(2)}
          </Text>
        </View>
      )}

      <View style={[styles.summaryRow, styles.totalRow]}>
        <Text style={[styles.sectionTitle, styles.total]}>
          {t(i18nKey.TITLES.TOTAL)}
        </Text>
        <Text style={[styles.sectionTitle, styles.total]}>
          ${finalTotal.toFixed(2)}
        </Text>
      </View>
    </View>
  );
};

export default memo(CartFooter);

const styles = StyleSheet.create({
  couponRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: METRICS.s(10),
  },
  couponText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    //marRight: METRICS.s(100),
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.WHITE_OPAC26,
    marginBottom: METRICS.s(16),
  },
  sectionTitle: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    marginBottom: METRICS.s(16),
  },
  dateTimeRow: {
    flexDirection: 'row',
    gap: METRICS.s(20),
  },
  dateCol: {
    flex: 1,
  },
  timeCol: {
    flex: 1,
  },
  fieldLabel: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.SemiBold,
    marginBottom: METRICS.s(6),
  },
  fieldValue: {
    paddingVertical: METRICS.s(4),
  },
  fieldValueText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },
  placeholder: {
    color: COLORS.GRAY_350,
  },
  fieldUnderline: {
    height: 1,
    backgroundColor: COLORS.WHITE_OPAC40,
    marginTop: METRICS.s(6),
    marginBottom: METRICS.s(16),
  },
  locationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: METRICS.s(4),
    paddingRight: METRICS.s(6),
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  total: {
    fontSize: Typography.fontSizes.fs16,
  },
  totalRow: {
    marginTop: METRICS.s(10),
  },
  applyButton: {
    borderWidth: 1,
    borderColor: COLORS.ACCENT,
    borderRadius: 6,
    paddingVertical: METRICS.s(3),
    paddingHorizontal: METRICS.s(16),
  },
  applyText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs12,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },
  top: {
    marginTop: METRICS.s(5),
  },
  noteInput: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    minHeight: METRICS.s(90),
    paddingVertical: METRICS.s(10),
    textAlignVertical: 'top',
  },
  green: {
    color: COLORS.GREEN,
  },
  infoIcon: {
    marginLeft: METRICS.s(5),
    width: METRICS.s(18),
    height: METRICS.s(18),
    borderRadius: METRICS.s(9),
  },
  deliveryRow: {
    flexDirection: 'row',
  },
  hintBox: {
    position: 'absolute',
    left: 10,
    top: METRICS.s(-60),
    width: '80%',
    backgroundColor: COLORS.BLACK,
    paddingHorizontal: METRICS.s(10),
    paddingVertical: METRICS.s(6),
    borderRadius: 6,
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 999,
  },
  hintText: {
    color: COLORS.GRAY_350,
    fontSize: Typography.fontSizes.fs12,
    fontFamily: Typography.fontFamily.Primary.Medium,
  },
  hitSlop: {
    left: 5,
    right: 15,
    top: 15,
    bottom: 15,
  },
});
