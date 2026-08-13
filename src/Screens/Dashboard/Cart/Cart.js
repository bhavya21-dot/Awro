import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  ImageBackground,
  Alert,
} from 'react-native';
import DatePicker from 'react-native-date-picker';
import { COLORS, METRICS, Typography } from '../../../Config/AppStyling';
import CartItem from '../../../Components/RenderItems/CartItem';
import { useDispatch, useSelector } from 'react-redux';
import { CONSTANTS, ICONS } from '../../../Config';
import { navigate } from '../../../Helpers/Navigation';
import { LoaderModal, LocationModal } from '../../../Components/Modals';
import { formatDate, formatTime } from '../../../Helpers/FormatDateTime';
import {
  createOrderRequest,
  getCartItemsRequest,
  getLocationRequest,
  setCouponData,
} from '../../../Redux/Slices/ProductSlice';
import { Button } from '../../../Components/Common';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../../i18n/locales/keys';

const Cart = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { getCartRes, locationRes, cartId, couponData, createOrderRes } =
    useSelector(state => state.product);
  console.log('Coupon Data: ', couponData);

  const [quantity, setQuantity] = useState('');
  const [cartItems, setCartItems] = useState([]);
  const [locationVisible, setLocationVisible] = useState(false);
  const [location, setLocation] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);

  const [note, setNote] = useState('');

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [dateString, setDateString] = useState('');
  const [openDatePicker, setOpenDatePicker] = useState(false);

  const [selectedTime, setSelectedTime] = useState(new Date());
  const [timeString, setTimeString] = useState('');
  const [openTimePicker, setOpenTimePicker] = useState(false);
  const [visible, setVisible] = useState(false);

  const total = cartItems.reduce((sum, item) => {
    const itemQuantity = Number(item?.quantity) || 1;
    const itemPrice = Number(item?.food_item?.price || item?.price) || 0;
    return sum + itemQuantity * itemPrice;
  }, 0);

  const discountPercent = couponData
    ? Number(couponData?.discountValue) || 0
    : 0;
  const appliedDiscount = (total * discountPercent) / 100;
  const deliveryCharge = total > 100 ? 0 : 2;
  const finalTotal = Math.max(0, total + deliveryCharge - appliedDiscount);

  const applyQuantityToAll = () => {
    const newQty = Number(quantity) || 0;
    setCartItems(currentItems =>
      currentItems.map(item => ({
        ...item,
        quantity: newQty,
      })),
    );
  };

  useEffect(() => {
    setVisible(true);
    dispatch(getCartItemsRequest());
  }, []);

  useEffect(() => {
    if (!getCartRes) return;

    const { response } = getCartRes;

    if (response) {
      console.log('Cart Items: ', response?.data);
      const cart = response?.data?.cart_items || [];
      //console.log('Food: ', foodItems);
      setCartItems(cart);
    }
    setVisible(false);
  }, [getCartRes]);

  const onLocationPress = () => {
    setVisible(true);
    dispatch(getLocationRequest());
    setLocationVisible(true);
  };

  const handleSelectedLocation = loc => {
    setSelectedLocation(loc);
    setLocationVisible(false);
  };

  useEffect(() => {
    if (!locationRes) return;

    const { response } = locationRes;

    if (response) {
      setLocation(response?.data);
      //console.log(response?.data);
    }
    setVisible(false);
  }, [locationRes]);

  const onCloseLocationModal = () => {
    setLocationVisible(false);
  };

  const onCouponRemove = () => {
    dispatch(setCouponData(null));
  };

  const handlePayment = () => {
    if (!dateString || !timeString || !locationString) {
      Alert.alert(
        'Empty fields',
        'Please make sure to fill in all the fields before proceeding',
      );
      return;
    }
    setVisible(true);
    const payload = {
      cartId: cartId,
      scheduleDate: dateString,
      scheduleTime: timeString.slice(0, -3),
      deliveryLocationId: selectedLocation?.id,
      deliveryNote: note,
      reorder: false,
      couponId: couponData ? couponData?.id : '',
    };
    dispatch(createOrderRequest(payload));
  };

  useEffect(() => {
    if (!createOrderRes) return;

    const { response } = createOrderRes;

    if (response) {
      //console.log('Create Order Response: ', response);
      //Alert.alert('Order Created', 'Ypur order has been created successfully');
    }
    setVisible(false);
  }, [createOrderRes]);

  const locationString = selectedLocation
    ? `${selectedLocation.address || ''}, ${selectedLocation.city || ''}, ${
        selectedLocation.pincode || ''
      }`
    : 'Select your location';

  const handleQuantityChange = useCallback((item, newQty, calculatedTotal) => {
    setCartItems(currentItems =>
      currentItems.map(cartItem =>
        cartItem.id === item.id
          ? {
              ...cartItem,
              quantity: newQty,
              itemTotal: calculatedTotal,
            }
          : cartItem,
      ),
    );
  }, []);

  const renderCartItem = useCallback(
    ({ item }) => (
      <CartItem
        item={item}
        onQuantityChange={(newQty, total) =>
          handleQuantityChange(item, newQty, total)
        }
      />
    ),
    [handleQuantityChange],
  );

  const renderHeader = () => (
    <View>
      <Text style={styles.sectionLabel}>
        {t(i18nKey.TEXTS.SELECTQUANTITYFORALL)}
      </Text>
      <View style={styles.quantityRow}>
        <TextInput
          style={styles.quantityInput}
          placeholder={t(i18nKey.PLACEHOLDERS.ENTERQUANTITY)}
          placeholderTextColor={COLORS.WHITE}
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="numeric"
        />
        <ImageBackground
          source={ICONS.BUTTONBG}
          resizeMode="cover"
          style={styles.applyBtn}
        >
          <TouchableOpacity onPress={applyQuantityToAll}>
            <Text style={styles.applyText}>{t(i18nKey.BUTTONS.APPLY)}</Text>
          </TouchableOpacity>
        </ImageBackground>
      </View>
    </View>
  );

  const renderFooter = () => (
    <View>
      <TouchableOpacity
        style={styles.couponRow}
        onPress={() => navigate(CONSTANTS.NAV.COUPON)}
      >
        <Text style={styles.couponText}>{t(i18nKey.TITLES.APPLYCOUPON)}</Text>
        <Image
          source={ICONS.RIGHTARROW}
          resizeMode="cover"
          style={{ marginTop: 5 }}
        />
      </TouchableOpacity>

      {!couponData ? (
        <View style={styles.divider} />
      ) : (
        <View style={styles.couponRow}>
          <Image source={ICONS.PROMO} resizeMode="contain" />
          <Text style={styles.couponText} numberOfLines={2}>
            ${couponData?.discountValue} saved with '{couponData?.title}'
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

      <Text style={styles.sectionTitle}>{t(i18nKey.TITLES.DATE)}</Text>
      <View style={styles.dateTimeRow}>
        <View style={styles.dateCol}>
          <Text style={styles.fieldLabel}>{t(i18nKey.TITLES.DATE)}</Text>
          <TouchableOpacity
            style={styles.fieldValue}
            onPress={() => setOpenDatePicker(true)}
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
            onPress={() => setOpenTimePicker(true)}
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
        multiline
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
          {deliveryCharge == 0
            ? t(i18nKey.TEXTS.FREE)
            : `$${deliveryCharge.toFixed(2)}`}
        </Text>
      </View>

      {couponData && (
        <View style={styles.summaryRow}>
          <Text style={styles.sectionTitle}>{t(i18nKey.TITLES.DISCOUNT)}</Text>
          <Text style={[styles.sectionTitle, { color: COLORS.GREEN }]}>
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

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={item => item?.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="always"
        style={styles.container}
        ListHeaderComponent={renderHeader}
        renderItem={renderCartItem}
        ListFooterComponent={renderFooter}
      />

      <LoaderModal visible={visible} />

      <DatePicker
        modal
        open={openDatePicker}
        date={selectedDate}
        mode="date"
        title="Select Delivery Date"
        minimumDate={new Date()}
        onConfirm={date => {
          setOpenDatePicker(false);
          setSelectedDate(date);
          setDateString(formatDate(date));
        }}
        onCancel={() => {
          setOpenDatePicker(false);
        }}
      />

      <DatePicker
        modal
        open={openTimePicker}
        date={selectedTime}
        mode="time"
        title="Select Delivery Time"
        onConfirm={time => {
          setOpenTimePicker(false);
          setSelectedTime(time);
          setTimeString(formatTime(time));
        }}
        onCancel={() => {
          setOpenTimePicker(false);
        }}
      />

      <View style={styles.cartpay}>
        <Button
          text={t(i18nKey.BUTTONS.CARTPAY)}
          onPress={handlePayment}
          style={styles.btnStyle}
        />
      </View>

      <LocationModal
        visible={locationVisible}
        onClose={onCloseLocationModal}
        data={location}
        onPress={item => handleSelectedLocation(item)}
      />
    </View>
  );
};

export default Cart;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: METRICS.s(16),
    paddingBottom: METRICS.s(100),
    alignItems: 'stretch',
  },
  cartList: {
    width: '100%',
    alignSelf: 'stretch',
  },
  itemsList: {
    flexGrow: 1,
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
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    paddingVertical: METRICS.s(6),
  },
  applyBtn: {
    overflow: 'hidden',
    backgroundColor: COLORS.APPLY_BTN,
    paddingHorizontal: METRICS.s(20),
    paddingVertical: METRICS.s(8),
    borderRadius: METRICS.ms(20),
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: METRICS.s(8),
    shadowOpacity: 0.6,
    borderColor: COLORS.BLACK,
    borderWidth: StyleSheet.hairlineWidth,
  },
  applyText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs12,
    fontFamily: Typography.fontFamily.Primary.Medium,
  },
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
  noteInput: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    paddingVertical: METRICS.s(4),
    minHeight: METRICS.s(40),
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
  cartpay: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    left: 0,
    paddingHorizontal: METRICS.s(30),
  },
  btnStyle: {
    borderRadius: METRICS.ms(18),
  },
});
