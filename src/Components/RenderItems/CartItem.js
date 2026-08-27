import React, { memo, useCallback, useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  FlatList,
} from 'react-native';
import { ICONS } from '../../Config';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { i18nKey } from '../../i18n/locales/keys';
import { useTranslation } from 'react-i18next';
import { CounterBtn } from '../Common';
import { FlashList } from '@shopify/flash-list';

const QUANTITIES = [5, 10, 15, 20, 25, 30, 35, 40, 45, 55, 60];
const MAX = 999;
const MIN = 1;

const CartItem = ({ item, onQuantityChange }) => {
  const { t } = useTranslation();
  const foodItem = item?.food_item ?? item;
  //console.log('Food Item: ', foodItem);
  const [quantity, setQuantity] = useState(Number(item?.itemCount) || 1);
  const itemPrice = Number(foodItem?.price) || 0;

  useEffect(() => {
    setQuantity(Number(item?.quantity ?? item?.itemCount) || 1);
  }, [item?.quantity, item?.itemCount]);

  const updateQuantity = useCallback(
    value => {
      const selectedQuantity = Number(value);

      if (!Number.isFinite(selectedQuantity)) {
        return;
      }

      const nextQuantity = Math.min(
        MAX,
        Math.max(MIN, Math.floor(selectedQuantity)),
      );

      const newTotal = itemPrice * nextQuantity;

      setQuantity(nextQuantity);
      onQuantityChange?.(nextQuantity, newTotal);
    },
    [itemPrice, onQuantityChange],
  );

  const productImage = {
    uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5s3uC1OmADS5mdpNCD_yFJKa2aK5qXr8JLA7Ya--7cIA5cu-hHOFdihk&s=10',
  };

  const renderItem = useCallback(
    ({ item: quantityOption }) => (
      <TouchableOpacity
        style={[
          styles.quantityOption,
          quantity === quantityOption && styles.selectedQuantityOption,
        ]}
        activeOpacity={0.8}
        onPress={() => updateQuantity(quantityOption)}
      >
        <Text style={styles.quantityOptionText}>{quantityOption}</Text>
      </TouchableOpacity>
    ),
    [quantity, updateQuantity],
  );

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
              {foodItem?.name ?? t(i18nKey.PLACEHOLDERS.FOOD)}
            </Text>
            <Text style={styles.subtitle}>
              {foodItem?.name ?? t(i18nKey.PLACEHOLDERS.FOOD)}
            </Text>

            <View style={styles.priceAndCounter}>
              <Text style={styles.price}>${itemPrice.toFixed(2)}</Text>

              <View style={styles.counter}>
                <CounterBtn onPress={() => updateQuantity(quantity - 1)} />

                <TextInput
                  value={String(quantity)}
                  onChangeText={updateQuantity}
                  keyboardType="number-pad"
                  style={styles.quantityInput}
                />
                <CounterBtn
                  increase={true}
                  onPress={() => updateQuantity(quantity + 1)}
                />
              </View>
            </View>
          </View>
        </View>

        <Text style={styles.quantityLabel}>{t(i18nKey.TEXTS.QUANTITIES)}</Text>

        <View style={styles.listContainer}>
          <FlashList
            contentContainerStyle={styles.quantityOptions}
            data={QUANTITIES}
            extraData={quantity}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.toString()}
            ItemSeparatorComponent={() => <View style={styles.space} />}
            renderItem={renderItem}
          />
        </View>
      </View>
    </View>
  );
};

export default memo(CartItem);

const styles = StyleSheet.create({
  container: {
    width: '115%',
    alignSelf: 'center',
    height: METRICS.s(195),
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
    //paddingBottom: METRICS.s(18),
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
    paddingRight: METRICS.s(14),
  },

  subtitle: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs12,
    fontFamily: Typography.fontFamily.Primary.Medium,
    marginTop: METRICS.s(3),
  },

  priceAndCounter: {
    flexDirection: 'row',
    marginTop: METRICS.s(12),
  },

  price: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    marginRight: METRICS.s(14),
  },

  counter: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },

  counterButton: {
    width: METRICS.s(20),
    height: METRICS.s(20),
    borderRadius: METRICS.s(10),
    //backgroundColor: COLORS.ACCENT,
    elevation: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: METRICS.s(8),
    shadowOpacity: 0.4,
    borderColor: COLORS.BLACK,
    borderWidth: StyleSheet.hairlineWidth,
  },

  counterSymbol: {
    color: COLORS.WHITE,
    fontSize: METRICS.ms(20),
    fontWeight: '700',
    lineHeight: METRICS.ms(22),
  },

  quantityInput: {
    width: METRICS.s(58),
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.Bold,
    textAlign: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.WHITE_OPAC52,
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
    //paddingHorizontal: METRICS.s(18),
  },

  quantityOption: {
    width: '35',
    height: METRICS.s(28),
    borderRadius: METRICS.s(8),
    borderWidth: 1,
    borderColor: COLORS.LIGHT_BLUE,
    backgroundColor: COLORS.LIGHT_BLUE_10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  selectedQuantityOption: {
    borderColor: COLORS.ACCENT,
    backgroundColor: COLORS.BLACK_OPAC33,
  },

  quantityOptionText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.Bold,
  },
  listContainer: {
    paddingHorizontal: METRICS.s(28),
  },
  space: {
    width: METRICS.s(4),
  },
});
