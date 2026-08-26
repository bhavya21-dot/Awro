import { StyleSheet, Text, View, ImageBackground } from 'react-native';
import React from 'react';
import { ICONS } from '../../Config';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';

const OrderCard = ({ item }) => {
  const status = item?.orderStatus;
  const orderItem = item?.order_items;
  const foodItem = orderItem[0]?.food_item;
  //console.log('Food Item: ', foodItem);
  return (
    <View style={styles.cardConatiner}>
      <ImageBackground source={ICONS.ORDERCARD} style={styles.card}>
        <View style={styles.rowContainer}>
          <View style={styles.topRow}>
            <Text style={styles.orderNumber}>
              {item.orderNumber ?? 'Order No'}
            </Text>
            <Text style={styles.statusText}>{status}</Text>
          </View>
          <View style={styles.middleRow}>
            <Text style={styles.middleText} numberOfLines={1}>
              {foodItem?.name ?? 'Products'}
            </Text>
          </View>

          <View style={styles.middleRow}>
            <Text style={styles.priceText}>${item.amount ?? 'Price'}</Text>
          </View>
        </View>
      </ImageBackground>
    </View>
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
