import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { ICONS } from '../../Config';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';

const PADDING = METRICS.s(10);
const GAP = METRICS.s(1);
const CARD_WIDTH = (METRICS.screenWidth - PADDING * 2 - GAP) / 2;

const Item = ({ item, onAddToCart, onInfoPress }) => {
  return (
    <View style={styles.container}>
      {/* Required food-card border image */}
      <Image
        source={ICONS.ITEMCARD}
        style={styles.cardBg}
        resizeMode="stretch"
      />

      {/* Product image overlapping the top of the card */}
      <Image
        source={item?.image}
        style={styles.productImage}
        resizeMode="cover"
      />

      <TouchableOpacity
        style={styles.infoButton}
        onPress={onInfoPress}
        activeOpacity={0.7}
      >
        <Image
          source={ICONS.INFO}
          style={styles.infoIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {item?.title}
        </Text>

        <Text style={styles.subtitle} numberOfLines={1}>
          {item?.subtitle ?? item?.description}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.price}>{item?.price}</Text>

          <TouchableOpacity onPress={onAddToCart} activeOpacity={0.8}>
            <Image
              source={ICONS.CART}
              style={styles.cartIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Item;

const styles = StyleSheet.create({
  container: {
    width: '51%',
    height: METRICS.s(240),
    marginBottom: METRICS.s(20),
  },

  cardBg: {
    position: 'absolute',
    top: METRICS.s(53),
    left: -10,
    width: '111%',
    height: METRICS.s(170),
  },

  productImage: {
    position: 'absolute',
    top: 0,
    left: 50,
    alignSelf: 'center',
    width: METRICS.s(98),
    height: METRICS.s(100),
    borderRadius: METRICS.s(17),
  },

  infoButton: {
    position: 'absolute',
    top: METRICS.s(70),
    right: METRICS.s(1),
  },

  infoIcon: {
    width: METRICS.s(22),
    height: METRICS.s(22),
  },

  content: {
    paddingHorizontal: 5,
    position: 'absolute',
    top: METRICS.s(105),
    left: METRICS.s(17),
    right: METRICS.s(17),
    bottom: METRICS.s(26),
  },

  title: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs15,
    fontFamily: Typography.fontFamily.Primary.Medium,
  },

  subtitle: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs12,
    fontFamily: Typography.fontFamily.Primary.Regular,
    marginTop: METRICS.s(3),
    marginBottom: METRICS.s(10),
  },

  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  price: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs15,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },

  cartIcon: {
    position: 'absolute',
    bottom: 0,
    right: -20,
    width: METRICS.s(25),
    height: METRICS.s(25),
  },
});
