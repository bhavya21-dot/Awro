import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  FlatList,
  Alert,
} from 'react-native';
import { COLORS, METRICS, Typography } from '../../../Config/AppStyling';
import CartItem from '../../../Components/RenderItems/CartItem';
import { useDispatch, useSelector } from 'react-redux';
import { getCartItemsRequest } from '../../../Redux/Slices/ProductSlice';

const DUMMY_CART_ITEMS = [
  {
    id: '1',
    title: 'Fruit Salad',
    subtitle: 'Fruit Salad',
    price: 20,
    quantity: 1,
    image: {
      uri: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=300&q=80',
    },
  },
  {
    id: '2',
    title: 'Salad Fruit',
    subtitle: 'none',
    price: 10,
    quantity: 1,
    image: {
      uri: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=300&q=80',
    },
  },
];

const Cart = ({ navigation }) => {
  const dispatch = useDispatch();
  const { getCartRes } = useSelector(state => state.product);
  const [quantity, setQuantity] = useState('');
  const [couponVisible, setCouponVisible] = useState(false);
  const [date, setDate] = useState('07/17/2026');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [note, setNote] = useState('');
  const [cartItems, setCartItems] = useState(DUMMY_CART_ITEMS);

  // useEffect(() => {
  //   dispatch(getCartItemsRequest());
  // }, [dispatch]);

  // useEffect(() => {
  //   if (!getCartRes) return;

  //   const { response, status } = getCartRes;

  //   if (response) {
  //     console.log('Cart Items: ', response?.data?.cart_items);
  //     Alert.alert('Fetched Items');
  //     setCartItems(response?.data?.cart_items);
  //   }
  // }, [getCartRes]);

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Text style={styles.sectionLabel}>
          SET QUANTITY FOR ALL CART PRODUCTS
        </Text>
        <View style={styles.quantityRow}>
          <TextInput
            style={styles.quantityInput}
            placeholder="Enter quantity..."
            placeholderTextColor={COLORS.GRAY_400}
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="numeric"
          />
          <TouchableOpacity style={styles.applyBtn}>
            <Text style={styles.applyText}>Apply</Text>
          </TouchableOpacity>
        </View>

        {/* Cart Items */}
        <FlatList
          style={styles.cartList}
          data={cartItems}
          keyExtractor={item => item.id}
          scrollEnabled={false}
          contentContainerStyle={styles.itemsList}
          renderItem={({ item }) => (
            <CartItem
              item={item}
              onQuantityChange={quantity => {
                setCartItems(currentItems =>
                  currentItems.map(cartItem =>
                    cartItem.id === item.id
                      ? { ...cartItem, quantity }
                      : cartItem,
                  ),
                );
              }}
            />
          )}
        />

        <TouchableOpacity style={styles.couponRow}>
          <Text style={styles.couponText}>Apply Coupon</Text>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Schedule Delivery</Text>
        <View style={styles.dateTimeRow}>
          <View style={styles.dateCol}>
            <Text style={styles.fieldLabel}>Date</Text>
            <TouchableOpacity style={styles.fieldValue}>
              <Text style={styles.fieldValueText}>{date || 'Select date'}</Text>
            </TouchableOpacity>
            <View style={styles.fieldUnderline} />
          </View>
          <View style={styles.timeCol}>
            <Text style={styles.fieldLabel}>Time</Text>
            <TouchableOpacity style={styles.fieldValue}>
              <Text
                style={[styles.fieldValueText, !time && styles.placeholder]}
              >
                {time || 'Select a delivery time'}
              </Text>
            </TouchableOpacity>
            <View style={styles.fieldUnderline} />
          </View>
        </View>

        <Text style={styles.fieldLabel}>Location</Text>
        <TouchableOpacity style={styles.locationRow}>
          <Text
            style={[styles.fieldValueText, !location && styles.placeholder]}
          >
            {location || 'Select your location'}
          </Text>
          <Text style={styles.chevron}>⌄</Text>
        </TouchableOpacity>
        <View style={styles.fieldUnderline} />

        <Text style={styles.fieldLabel}>Note</Text>
        <TextInput
          style={styles.noteInput}
          placeholder="Enter your notes"
          placeholderTextColor={COLORS.GRAY_400}
          value={note}
          onChangeText={setNote}
          multiline
        />
        <View style={styles.fieldUnderline} />
      </ScrollView>

      <TouchableOpacity style={styles.payBtn}>
        <Text style={styles.payText}>Pay To Continue</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Cart;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: METRICS.s(16),
    paddingBottom: METRICS.s(100),
    alignItems: 'stretch',
  },
  cartList: {
    width: '100%',
    alignSelf: 'stretch',
  },
  itemsList: {
    width: '100%',
    marginBottom: METRICS.s(8),
  },
  sectionLabel: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs11,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    letterSpacing: 0.5,
    marginTop: METRICS.s(12),
    marginBottom: METRICS.s(8),
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: METRICS.s(16),
    gap: METRICS.s(10),
  },
  quantityInput: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.WHITE,
    color: COLORS.WHITE,
    fontSize: METRICS.ms(14),
    paddingVertical: METRICS.s(6),
  },
  applyBtn: {
    backgroundColor: '#c9882a',
    paddingHorizontal: METRICS.s(20),
    paddingVertical: METRICS.s(8),
    borderRadius: METRICS.ms(20),
  },
  applyText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs12,
    fontFamily: Typography.fontFamily.Primary.Medium,
  },
  couponRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: METRICS.s(16),
  },
  couponText: {
    color: COLORS.WHITE,
    fontSize: METRICS.ms(15),
    fontWeight: '500',
  },
  chevron: {
    color: COLORS.WHITE,
    fontSize: METRICS.ms(20),
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
    marginBottom: METRICS.s(16),
  },
  sectionTitle: {
    color: COLORS.WHITE,
    fontSize: METRICS.ms(16),
    fontWeight: '700',
    marginBottom: METRICS.s(16),
  },
  dateTimeRow: {
    flexDirection: 'row',
    gap: METRICS.s(20),
    marginBottom: METRICS.s(20),
  },
  dateCol: {
    flex: 1,
  },
  timeCol: {
    flex: 1,
  },
  fieldLabel: {
    color: COLORS.WHITE,
    fontSize: METRICS.ms(13),
    marginBottom: METRICS.s(6),
  },
  fieldValue: {
    paddingVertical: METRICS.s(4),
  },
  fieldValueText: {
    color: COLORS.WHITE,
    fontSize: METRICS.ms(14),
    fontWeight: '600',
  },
  placeholder: {
    color: COLORS.WHITE,
    fontWeight: '400',
  },
  fieldUnderline: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.25)',
    marginTop: METRICS.s(6),
    marginBottom: METRICS.s(16),
  },
  locationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: METRICS.s(4),
  },
  noteInput: {
    color: COLORS.WHITE,
    fontSize: METRICS.ms(14),
    paddingVertical: METRICS.s(4),
    minHeight: METRICS.s(40),
  },
  payBtn: {
    position: 'absolute',
    bottom: METRICS.s(34),
    left: METRICS.s(20),
    right: METRICS.s(20),
    backgroundColor: '#c9882a',
    paddingVertical: METRICS.s(16),
    borderRadius: METRICS.ms(30),
    alignItems: 'center',
  },
  payText: {
    color: COLORS.WHITE,
    fontSize: METRICS.ms(16),
    fontWeight: '600',
  },
});
