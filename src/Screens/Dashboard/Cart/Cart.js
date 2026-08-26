import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, StyleSheet, Alert, Keyboard } from 'react-native';
import { KeyboardAwareFlatList } from 'react-native-keyboard-aware-scroll-view';
import DatePicker from 'react-native-date-picker';
import { COLORS, METRICS, Typography } from '../../../Config/AppStyling';
import CartItem from '../../../Components/RenderItems/CartItem';
import { CartHeader, CartFooter, Empty } from './Components';
import { useDispatch, useSelector } from 'react-redux';
import { CONSTANTS } from '../../../Config';
import { LoaderModal, LocationModal } from '../../../Components/Modals';
import { formatDate, formatTime } from '../../../Helpers/FormatDateTime';
import {
  createOrderRequest,
  getCartItemsRequest,
  getLocationRequest,
  resetRes,
  setCouponData,
  updateCartItemQuantity,
} from '../../../Redux/Slices/ProductSlice';
import { Button } from '../../../Components/Common';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../../i18n/locales/keys';
import { goBack } from '../../../Helpers/Navigation';

const Cart = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const {
    cartItems = [],
    cartLoaded,
    getCartRes,
    locationRes,
    cartId,
    couponData,
    createOrderRes,
  } = useSelector(state => state.product);
  //console.log('Coupon Data: ', couponData);
  //console.log('Cart Items: ', cartItems);

  const [quantity, setQuantity] = useState('');
  const cartLength = cartItems.length;
  const [locationVisible, setLocationVisible] = useState(false);
  const [location, setLocation] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [note, setNote] = useState('');
  const [visible, setVisible] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const onHintPress = () => {
    setShowHint(prev => !prev);
  };

  // --------------- Date and Time Functions ---------------

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [dateString, setDateString] = useState('');

  const [selectedTime, setSelectedTime] = useState(new Date());
  const [timeString, setTimeString] = useState('');
  const [pickerMode, setPickerMode] = useState(CONSTANTS.MODE.DATE);
  const isDate = pickerMode === CONSTANTS.MODE.DATE;
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const isSameDay = (firstDate, secondDate) =>
    firstDate.toDateString() === secondDate.toDateString();

  const getMinimumTime = (date = selectedDate) => {
    const now = new Date();
    now.setSeconds(0, 0);
    const minimumTime = new Date(now.getTime() + 20 * 60 * 1000);

    return isSameDay(date, now) ? minimumTime : undefined;
  };

  const onConfirmTime = time => {
    const minimumTime = getMinimumTime();

    if (minimumTime && time < minimumTime) {
      setIsPickerOpen(false);
      setSelectedTime(minimumTime);
      Alert.alert(
        t(i18nKey.ALERTS.INVALIDTIME),
        t(i18nKey.ALERTS.INVALIDTIMEMSG),
        [
          {
            text: t(i18nKey.BUTTONS.OK),
            onPress: () => setIsPickerOpen(true),
          },
        ],
      );
      return;
    }
    setIsPickerOpen(false);
    setSelectedTime(time);
    setTimeString(formatTime(time));
  };

  const maximumDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 5);
    return maxDate;
  };

  const onConfirmDate = date => {
    setIsPickerOpen(false);
    setSelectedDate(date);
    setDateString(formatDate(date));
    if (isSameDay(date, new Date())) {
      const minimumTime = getMinimumTime(date);

      if (selectedTime < minimumTime) {
        setTimeString('');
      }
    }
  };

  const openPicker = mode => {
    setPickerMode(mode);
    setIsPickerOpen(true);
  };

  const parsePrice = value =>
    Number(String(value ?? '').replace(/[^0-9.-]/g, '')) || 0;

  const total = useMemo(
    () =>
      cartItems.reduce((sum, item) => {
        const itemQuantity = Number(item?.quantity ?? item?.itemCount) || 1;

        const itemPrice = parsePrice(item?.food_item?.price ?? item?.price);

        return sum + itemQuantity * itemPrice;
      }, 0),
    [cartItems],
  );

  const discountPercent = couponData
    ? Number(couponData?.discountValue) || 0
    : 0;
  const appliedDiscount = (total * discountPercent) / 100;
  const deliveryCharge = total > 100 ? 0 : 2;
  const finalTotal = Math.max(0, total + deliveryCharge - appliedDiscount);

  const applyQuantityToAll = () => {
    const newQty = Number(quantity) || 0;

    if (newQty >= 1000) {
      Alert.alert(t(i18nKey.ALERTS.QTY), t(i18nKey.ALERTS.HIGHQTYTEXT));
      Keyboard.dismiss();
      return;
    }
    cartItems.forEach(item => {
      dispatch(
        updateCartItemQuantity({
          foodId: item.foodId,
          quantity: newQty,
        }),
      );
    });
    Keyboard.dismiss();
  };

  useEffect(() => {
    if (!cartLoaded) {
      dispatch(getCartItemsRequest());
    }
  }, [cartLoaded, dispatch]);

  useEffect(() => {
    if (!getCartRes) return;

    const { status, response } = getCartRes;

    if (status === CONSTANTS.RESPONSE.NULL) {
      //setVisible(true);
    } else if (status === CONSTANTS.RESPONSE.SUCCESS) {
      console.log('Cart Items: ', response?.data);
    } else if (status === CONSTANTS.RESPONSE.FAILED) {
      Alert.alert(t(i18nKey.ALERTS.CART), t(i18nKey.ALERTS.CARTTEXT));
      return;
    }
    setVisible(false);
  }, [getCartRes, t]);

  const onLocationPress = () => {
    dispatch(getLocationRequest());
    setLocationVisible(true);
  };

  const handleSelectedLocation = loc => {
    setSelectedLocation(loc);
    setLocationVisible(false);
  };

  useEffect(() => {
    const fetchLocationResponse = () => {
      if (!locationRes) return;

      const { status, response } = locationRes;
      //console.log('Location Response: ', response);

      if (status === CONSTANTS.RESPONSE.NULL) {
        //setVisible(true);
      } else if (status === CONSTANTS.RESPONSE.SUCCESS) {
        setVisible(false);
        setLocation(response?.data);
        //console.log(response?.data);
      } else if (status === CONSTANTS.RESPONSE.FAILED) {
        setVisible(false);
        Alert.alert(t(i18nKey.ALERTS.LOCATION), t(i18nKey.ALERTS.LOCATIONTEXT));
        return;
      }
    };
    fetchLocationResponse();
  }, [locationRes, t]);

  const onCloseLocationModal = () => {
    setLocationVisible(false);
  };

  const onCouponRemove = () => {
    dispatch(setCouponData(null));
  };

  const handlePayment = () => {
    if (!dateString || !timeString || !locationString) {
      Alert.alert(t(i18nKey.ALERTS.INFO), t(i18nKey.ALERTS.INFOTEXT));
      return;
    }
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

    const { status, response } = createOrderRes;
    console.log('Create Order Response: ', createOrderRes);

    if (status === CONSTANTS.RESPONSE.NULL) {
      setVisible(true);
    }
    console.log('Status:', status);
    if (status === CONSTANTS.RESPONSE.SUCCESS) {
      setVisible(false);
      console.log('Create Order Response: ', response);
      Alert.alert(t(i18nKey.ALERTS.ORDER), t(i18nKey.ALERTS.ORDERTEXT), [
        {
          text: t(i18nKey.BUTTONS.OK),
          style: 'default',
          onPress: () => {
            goBack();
            dispatch(resetRes());
          },
        },
      ]);

      return;
    }
    if (status === CONSTANTS.RESPONSE.FAILED) {
      Alert.alert(t(i18nKey.ALERTS.ORDERFAIL), t(i18nKey.ALERTS.ORDERFAILTEXT));
      setVisible(false);
      console.log('Error while ordering: ', response);
      return;
    }
  }, [createOrderRes]);

  const locationString = selectedLocation
    ? `${selectedLocation.address || ''}, ${selectedLocation.city || ''}, ${
        selectedLocation.pincode || ''
      }`
    : t(i18nKey.PLACEHOLDERS.LOCATION);

  const handleQuantityChange = useCallback(
    (item, newQty) => {
      dispatch(
        updateCartItemQuantity({
          foodId: item.foodId,
          quantity: newQty,
        }),
      );
    },
    [dispatch],
  );

  const renderCartItem = useCallback(
    ({ item }) => (
      <CartItem
        item={item}
        onQuantityChange={(newQty, itemTotal) =>
          handleQuantityChange(item, newQty, itemTotal)
        }
      />
    ),
    [handleQuantityChange],
  );

  return (
    <View style={styles.container}>
      <KeyboardAwareFlatList
        extraHeight={METRICS.s(120)}
        extraScrollHeight={METRICS.s(60)}
        bounces={cartLength > 0}
        data={cartItems}
        keyExtractor={(item, index) => item?.id ?? `cart-item-${index}`}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        style={styles.container}
        ListHeaderComponent={
          cartLength > 0 && (
            <CartHeader
              quantity={quantity}
              setQuantity={setQuantity}
              onApply={applyQuantityToAll}
              t={t}
            />
          )
        }
        renderItem={renderCartItem}
        ListFooterComponent={
          cartLength > 0 && (
            <CartFooter
              t={t}
              timeString={timeString}
              dateString={dateString}
              onCouponRemove={onCouponRemove}
              setNote={setNote}
              onOpenDatePicker={() => openPicker('date')}
              onOpenTimePicker={() => openPicker('time')}
              onLocationPress={onLocationPress}
              selectedLocation={selectedLocation}
              locationString={locationString}
              note={note}
              total={total}
              deliveryCharge={deliveryCharge}
              appliedDiscount={appliedDiscount}
              finalTotal={finalTotal}
              couponData={couponData}
              onHintPress={onHintPress}
              showHint={showHint}
            />
          )
        }
        ListEmptyComponent={<Empty />}
      />

      <LoaderModal visible={visible} />

      <DatePicker
        modal
        open={isPickerOpen}
        date={isDate ? selectedDate : selectedTime}
        mode={pickerMode}
        title={
          isDate ? t(i18nKey.TITLES.DATEPICKER) : t(i18nKey.TITLES.TIMEPICKER)
        }
        minimumDate={
          isDate ? new Date(new Date().setHours(0, 0, 0, 0)) : getMinimumTime()
        }
        maximumDate={isDate ? maximumDate() : undefined}
        onConfirm={value =>
          isDate ? onConfirmDate(value) : onConfirmTime(value)
        }
        onCancel={() => setIsPickerOpen(false)}
      />

      {cartLength > 0 && (
        <View style={styles.cartpay}>
          <Button
            text={t(i18nKey.BUTTONS.CARTPAY)}
            onPress={handlePayment}
            style={styles.btnStyle}
          />
        </View>
      )}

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
