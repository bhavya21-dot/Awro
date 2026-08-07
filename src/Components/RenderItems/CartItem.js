import React, { useState } from 'react';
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
import { COLORS, METRICS } from '../../Config/AppStyling';

const QUANTITY = [5, 10, 15, 20, 25, 30, 35, 40, 45];

const CartItem = ({ item, onQuantityChange }) => {
  const [quantity, setQuantity] = useState(item?.quantity || 1);

  const handleUpdate = newQty => {
    const val = Math.max(1, newQty);
    setQuantity(val);
    if (onQuantityChange) onQuantityChange(val);
  };

  return (
    <View style={styles.container}>
      <Image
        source={ICONS.ITEMCARD}
        style={styles.cardBg}
        resizeMode="stretch"
      />

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Image
            source={
              item?.image
                ? { uri: item.image }
                : ICONS.FRUITSALAD || ICONS.APPLE
            }
            style={styles.productImage}
            resizeMode="cover"
          />

          <View style={styles.detailsContainer}>
            <Text style={styles.title}>{item?.title || 'Fruit Salad'}</Text>
            <Text style={styles.subtitle}>
              {item?.subtitle || 'Fruit Salad'}
            </Text>

            <View style={styles.priceRow}>
              <Text style={styles.price}>
                ${item?.price ? Number(item.price).toFixed(2) : '20.00'}
              </Text>

              <View style={styles.counterWrapper}>
                <TouchableOpacity
                  style={styles.circleBtn}
                  onPress={() => handleUpdate(quantity - 1)}
                >
                  <Text style={styles.btnText}>-</Text>
                </TouchableOpacity>

                <TextInput
                  style={styles.qtyInput}
                  value={String(quantity)}
                  keyboardType="numeric"
                  onChangeText={val => handleUpdate(Number(val) || 1)}
                />

                <TouchableOpacity
                  style={styles.circleBtn}
                  onPress={() => handleUpdate(quantity + 1)}
                >
                  <Text style={styles.btnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        <Text style={styles.presetLabel}>SELECT QUANTITY</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.presetScroll}
        >
          {QUANTITY.map(qty => (
            <TouchableOpacity
              key={qty}
              style={[
                styles.presetChip,
                quantity === qty && styles.activePresetChip,
              ]}
              onPress={() => handleUpdate(qty)}
            >
              <Text
                style={[
                  styles.presetText,
                  quantity === qty && styles.activePresetText,
                ]}
              >
                {qty}
              </Text>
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
    width: '100%',
    height: '40%',
    //marginVertical: METRICS.s(10),
    borderRadius: METRICS.s(16),
    overflow: 'hidden',
  },
  cardBg: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },
  content: {
    padding: METRICS.s(30),
  },
  topRow: {
    flexDirection: 'row',
  },
  productImage: {
    width: METRICS.s(70),
    height: METRICS.s(70),
    borderRadius: METRICS.s(14),
  },
  detailsContainer: {
    flex: 1,
    marginLeft: METRICS.s(12),
  },
  title: {
    color: COLORS.WHITE,
    fontSize: METRICS.s(16),
    fontWeight: 'bold',
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: METRICS.s(12),
    marginTop: METRICS.s(2),
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: METRICS.s(8),
  },
  price: {
    color: COLORS.WHITE,
    fontSize: METRICS.s(16),
    fontWeight: 'bold',
  },
  counterWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circleBtn: {
    width: METRICS.s(22),
    height: METRICS.s(22),
    borderRadius: METRICS.s(11),
    backgroundColor: '#E5A22B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    color: '#000',
    fontSize: METRICS.s(14),
    fontWeight: 'bold',
    lineHeight: METRICS.s(16),
  },
  qtyInput: {
    color: '#FFFFFF',
    fontSize: METRICS.s(15),
    fontWeight: '600',
    marginHorizontal: METRICS.s(12),
    padding: 0,
    minWidth: METRICS.s(20),
    textAlign: 'center',
  },
  presetLabel: {
    color: '#E1F1FF',
    fontSize: METRICS.s(10),
    fontWeight: '700',
    marginTop: METRICS.s(14),
    marginBottom: METRICS.s(8),
    letterSpacing: 0.5,
  },
  presetScroll: {
    gap: METRICS.s(6),
  },
  presetChip: {
    width: METRICS.s(36),
    height: METRICS.s(32),
    borderRadius: METRICS.s(8),
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activePresetChip: {
    backgroundColor: '#E5A22B',
    borderColor: '#E5A22B',
  },
  presetText: {
    color: '#FFFFFF',
    fontSize: METRICS.s(12),
    fontWeight: '600',
  },
  activePresetText: {
    color: '#000000',
  },
});
