import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { ICONS } from '../../Config';
import { COLORS, METRICS } from '../../Config/AppStyling';

const Item = ({ item, onAddToCart, onInfoPress }) => {
  return (
    <View style={styles.container}>
      <Image
        source={ICONS.ITEMCARD}
        style={styles.cardBg}
        resizeMode="stretch"
      />

      {/* Floating Top Product Image */}
      <View style={styles.productImageWrapper}>
        <Image
          source={{
            uri: 'https://www.shutterstock.com/image-photo/veg-extravaganza-loaded-flavorful-pizza-600w-2700208497.jpg',
          }}
          style={styles.productImage}
          resizeMode="cover"
        />
      </View>

      {/* Top Right Info Icon */}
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

      <View style={styles.contentContainer}>
        <Text style={styles.title} numberOfLines={2}>
          {item?.name}
        </Text>

        <Text style={styles.subtitle} numberOfLines={1}>
          {item?.description || 'Pumpkin Spice Ov...'}
        </Text>

        <View style={styles.footerRow}>
          <Text style={styles.price}>
            ${item?.price ? Number(item.price).toFixed(2) : '20.00'}
          </Text>

          <TouchableOpacity
            style={styles.cartButton}
            onPress={onAddToCart}
            activeOpacity={0.8}
          >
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
    width: '50%',
    marginTop: METRICS.s(50),
    marginBottom: -50,
    paddingTop: METRICS.s(1),
  },
  cardBg: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '80%',
  },
  productImageWrapper: {
    position: 'absolute',
    top: -80,
    alignSelf: 'center',
    zIndex: 10,
    borderRadius: METRICS.s(16),
    overflow: 'hidden',
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  productImage: {
    width: METRICS.s(100),
    height: METRICS.s(100),
    borderRadius: METRICS.s(16),
  },
  infoButton: {
    position: 'absolute',
    top: METRICS.s(16),
    right: METRICS.s(28),
    zIndex: 10,
  },
  infoIcon: {
    width: METRICS.s(20),
    height: METRICS.s(20),
  },
  contentContainer: {
    paddingHorizontal: METRICS.s(20),
    paddingTop: METRICS.s(40),
    paddingBottom: METRICS.s(80),
  },
  title: {
    color: COLORS.WHITE,
    fontSize: METRICS.s(14),
    fontWeight: '700',
    lineHeight: METRICS.s(18),
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: METRICS.s(11),
    marginTop: METRICS.s(4),
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: METRICS.s(12),
  },
  price: {
    color: COLORS.WHITE,
    fontSize: METRICS.s(15),
    fontWeight: 'bold',
  },
  cartButton: {
    width: METRICS.s(34),
    height: METRICS.s(34),
    borderRadius: METRICS.s(17),
    backgroundColor: 'rgba(0, 30, 50, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartIcon: {
    width: '100%',
    height: '100%',
  },
});
