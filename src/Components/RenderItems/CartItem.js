import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { ICONS } from '../../Config';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { Input } from '../Common';

const QUANTITIES = [5, 10, 15, 20, 25, 30, 35, 40, 45];

const CartItem = ({ item, onQuantityChange }) => {
  const [quantity, setQuantity] = useState(Number(item?.quantity) || 1);

  useEffect(() => {
    setQuantity(Number(item?.quantity) || 1);
  }, [item?.quantity]);

  const updateQuantity = value => {
    const nextQuantity = Math.max(1, Number(value) || 1);

    setQuantity(nextQuantity);
    onQuantityChange?.(nextQuantity);
  };

  const productImage =
    typeof item?.image === 'string' ? { uri: item.image } : item?.image;

  return (
    <View style={styles.container}>
      <Image
        source={ICONS.ITEMCARD}
        style={styles.cardBackground}
        resizeMode="stretch"
      />

      <View style={styles.content}>
        <View style={styles.productRow}>
          <Image
            source={productImage}
            style={styles.productImage}
            resizeMode="cover"
          />
          <View style={styles.productDetails}>
            <Text style={styles.title} numberOfLines={1}>
              {item?.title ?? 'Fruit Salad'}
            </Text>
            <Text style={styles.subtitle}>
              {item?.subtitle ?? 'Fruit Salad'}
            </Text>

            <View style={styles.priceAndCounter}>
              <Text style={styles.price}>$20</Text>

              <View style={styles.counter}>
                <TouchableOpacity
                  style={styles.counterButton}
                  activeOpacity={0.8}
                  onPress={() => updateQuantity(quantity - 1)}
                >
                  <Text style={styles.counterSymbol}>-</Text>
                </TouchableOpacity>

                <TextInput
                  value={quantity}
                  onChange={updateQuantity}
                  keyboardType="number-pad"
                  style={styles.quantityInput}
                />
                <TouchableOpacity
                  style={styles.counterButton}
                  activeOpacity={0.8}
                  onPress={() => updateQuantity(quantity + 1)}
                >
                  <Text style={styles.counterSymbol}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        <Text style={styles.quantityLabel}>SELECT QUANTITY</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.quantityOptions}
        >
          {QUANTITIES.map(value => (
            <TouchableOpacity
              key={value}
              style={[
                styles.quantityOption,
                quantity === value && styles.selectedQuantityOption,
              ]}
              activeOpacity={0.8}
              onPress={() => updateQuantity(value)}
            >
              <Text style={styles.quantityOptionText}>{value}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

export default CartItem;

const styles = StyleSheet.create({
  container: {
    width: '115%',
    alignSelf: 'center',
    height: METRICS.s(195),
    marginBottom: METRICS.s(22),
  },

  cardBackground: {
    position: 'absolute',
    top: 0,
    width: '100%',
    height: '100%',
  },

  content: {
    flex: 1,
    paddingTop: METRICS.s(15),
    paddingHorizontal: METRICS.s(18),
    paddingBottom: METRICS.s(18),
  },

  productRow: {
    flexDirection: 'row',
  },

  productImage: {
    marginTop: METRICS.s(14),
    marginLeft: METRICS.s(28),
    width: METRICS.s(60),
    height: METRICS.s(60),
    borderRadius: METRICS.s(10),
  },

  productDetails: {
    flex: 1,
    marginLeft: METRICS.s(14),
    paddingTop: METRICS.s(12),
  },

  title: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs15,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },

  subtitle: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs12,
    fontFamily: Typography.fontFamily.Primary.Medium,
    marginTop: METRICS.s(3),
  },

  priceAndCounter: {
    flexDirection: 'row',
    marginTop: METRICS.s(6),
  },

  price: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    marginRight: METRICS.s(14),
  },

  counter: {
    flexDirection: 'row',
    //alignItems: 'center',
    justifyContent: 'space-evenly',
  },

  counterButton: {
    width: METRICS.s(20),
    height: METRICS.s(20),
    borderRadius: METRICS.s(10),
    backgroundColor: COLORS.ACCENT,
    elevation: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },

  counterSymbol: {
    color: COLORS.WHITE,
    fontSize: METRICS.ms(20),
    fontWeight: '700',
    lineHeight: METRICS.ms(22),
  },

  quantityInput: {
    marginTop: METRICS.s(-22),
    width: METRICS.s(58),
    color: COLORS.WHITE,
    fontSize: METRICS.ms(16),
    fontWeight: '700',
    textAlign: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.32)',
  },

  quantityLabel: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs9,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    marginTop: METRICS.s(14),
    marginBottom: METRICS.s(8),
    marginLeft: METRICS.s(30),
  },

  quantityOptions: {
    flexDirection: 'row',
    width: '100%',
    gap: METRICS.s(4),
    paddingHorizontal: METRICS.s(24),
    //justifyContent: 'space-between',
  },

  quantityOption: {
    flexGrow: 1,
    flexBasis: 0,
    height: METRICS.s(28),
    borderRadius: METRICS.s(6),
    borderWidth: 1,
    borderColor: 'rgba(220, 242, 255, 0.30)',
    backgroundColor: 'rgba(126, 177, 197, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  selectedQuantityOption: {
    borderColor: COLORS.ACCENT,
    backgroundColor: 'rgba(229, 162, 43, 0.22)',
  },

  quantityOptionText: {
    color: COLORS.WHITE,
    fontSize: METRICS.ms(13),
    fontWeight: '700',
  },
});
