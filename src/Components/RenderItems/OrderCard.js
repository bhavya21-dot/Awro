import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import { CONSTANTS, ICONS } from '../../Config';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';
import { navigate } from '../../Helpers/Navigation';

const OrderCard = ({ item, onPress }) => {
  const { t } = useTranslation();
  const status = item?.orderStatus;
  const orderItem = item?.order_items;
  const foodItem = orderItem.map(order => order?.food_item?.name).join(',');
  //console.log('Food Item: ', foodItem);

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
      <View style={styles.cardConatiner}>
        <ImageBackground source={ICONS.ORDERCARD} style={styles.card}>
          <View style={styles.rowContainer}>
            <View style={styles.topRow}>
              <Text style={styles.orderNumber}>
                {item.orderNumber ?? t(i18nKey.PLACEHOLDERS.ORDERNO)}
              </Text>
              <Text style={styles.statusText}>{status}</Text>
            </View>
            <View style={styles.middleRow}>
              <Text style={styles.middleText} numberOfLines={1}>
                {foodItem ?? t(i18nKey.PLACEHOLDERS.PRODUCTS)}
              </Text>
            </View>
            <View style={styles.middleRow}>
              <Text style={styles.priceText}>
                ${item.amount ?? t(i18nKey.PLACEHOLDERS.PRICE)}
              </Text>
            </View>
          </View>
        </ImageBackground>
      </View>
    </TouchableOpacity>
  );
};

export default OrderCard;

const styles = StyleSheet.create({
  cardConatiner: {
    width: '100%',
    height: METRICS.s(90),
    marginLeft: METRICS.s(-9),
  },
  card: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    aspectRatio: 4.3,
    alignSelf: 'center',
  },
  rowContainer: {
    marginLeft: METRICS.s(45),
    marginRight: METRICS.s(30),
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: METRICS.s(12),
  },
  orderNumber: {
    fontSize: Typography.fontSizes.fs15,
    color: COLORS.WHITE,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },
  middleRow: {
    marginTop: METRICS.s(5),
  },
  middleText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs12,
    fontFamily: Typography.fontFamily.Primary.Medium,
  },
  priceText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },
  statusText: {
    color: COLORS.ACCENT_LIGHT,
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },
});
