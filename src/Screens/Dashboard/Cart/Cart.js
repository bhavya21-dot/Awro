import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, StyleSheet, Alert, Keyboard } from 'react-native';
import {
  KeyboardAwareFlatList,
  KeyboardAwareScrollView,
} from 'react-native-keyboard-aware-scroll-view';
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
  getCartReset,
  getLocationRequest,
  resetRes,
  setCouponData,
  updateCartItemQuantity,
} from '../../../Redux/Slices/ProductSlice';
import { Button } from '../../../Components/Common';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../../i18n/locales/keys';
import { goBack } from '../../../Helpers/Navigation';
import { FlashList } from '@shopify/flash-list';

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
  //console.log('Cart ID: ', cartId);
  //console.log('Cart Items in Redux state: ', cartItems);

  const [quantity, setQuantity] = useState('');
  const cartLength = cartItems.length;
  const [locationVisible, setLocationVisible] = useState(false);
  const [location, setLocation] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [note, setNote] = useState('');
  const [visible, setVisible] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const onHintPress = useCallback(() => {
    setShowHint(prev => !prev);
  }, []);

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

  const getMinimumTime = useCallback(
    (date = selectedDate) => {
      const now = new Date();
      now.setSeconds(0, 0);
      const minimumTime = new Date(now.getTime() + 20 * 60 * 1000);

      return isSameDay(date, now) ? minimumTime : undefined;
    },
    [selectedDate],
  );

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

  const openPicker = useCallback(mode => {
    setPickerMode(mode);
    setIsPickerOpen(true);
  }, []);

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

  const applyQuantityToAll = useCallback(() => {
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
  }, [cartItems, dispatch, quantity, t]);

  useEffect(() => {
    if (!cartLoaded) {
      dispatch(getCartItemsRequest());
    }
  }, [cartLoaded, dispatch]);

  useEffect(() => {
    if (!getCartRes) return;

    const { status, response } = getCartRes;

    if (status === CONSTANTS.RESPONSE.SUCCESS) {
      console.log('Cart Items: ', response);
    }
    if (status === CONSTANTS.RESPONSE.FAILED) {
      if (cartLength < 1) return;
      Alert.alert(t(i18nKey.ALERTS.CART), t(i18nKey.ALERTS.CARTTEXT));
      dispatch(getCartReset());
      return;
    }
    setVisible(false);
  }, [getCartRes, dispatch]);

  const onLocationPress = useCallback(() => {
    dispatch(getLocationRequest());
    setLocationVisible(true);
  }, [dispatch]);

  const handleSelectedLocation = useCallback(loc => {
    setSelectedLocation(loc);
    setLocationVisible(false);
  }, []);

  useEffect(() => {
    if (!locationRes) return;

    const { status, response } = locationRes;

    if (status === CONSTANTS.RESPONSE.SUCCESS) {
      setVisible(false);
      setLocation(response?.data);
    } else if (status === CONSTANTS.RESPONSE.FAILED) {
      setVisible(false);
      Alert.alert(t(i18nKey.ALERTS.LOCATION), t(i18nKey.ALERTS.LOCATIONTEXT));
      dispatch(getCartReset());
    }
  }, [locationRes, t, dispatch]);

  const onCloseLocationModal = useCallback(() => {
    setLocationVisible(false);
  }, []);

  const onCouponRemove = useCallback(() => {
    dispatch(setCouponData(null));
  }, [dispatch]);

  const locationString = useMemo(() => {
    return selectedLocation
      ? `${selectedLocation.address || ''}, ${selectedLocation.city || ''}, ${
          selectedLocation.pincode || ''
        }`
      : t(i18nKey.PLACEHOLDERS.LOCATION);
  }, [selectedLocation, t]);

  const handlePayment = useCallback(() => {
    if (!dateString || !timeString || !selectedLocation) {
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
  }, [
    cartId,
    couponData,
    dateString,
    dispatch,
    note,
    selectedLocation,
    timeString,
    t,
  ]);

  useEffect(() => {
    if (!createOrderRes) return;

    const { status, response } = createOrderRes;
    console.log('Create Order Response: ', createOrderRes);

    if (status === CONSTANTS.RESPONSE.NULL) {
      setVisible(true);
    }
    if (status === CONSTANTS.RESPONSE.SUCCESS) {
      setVisible(false);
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
      setVisible(false);
      Alert.alert(t(i18nKey.ALERTS.ORDERFAIL), t(i18nKey.ALERTS.ORDERFAILTEXT));
      console.log('Error while ordering: ', response);
      dispatch(resetRes());
      return;
    }
  }, [createOrderRes, dispatch, t]);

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
        onQuantityChange={newQty => handleQuantityChange(item, newQty)}
      />
    ),
    [handleQuantityChange],
  );

  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.keyboardScroll}
        showsVerticalScrollIndicator={false}
        extraHeight={METRICS.s(120)}
        extraScrollHeight={METRICS.s(60)}
        keyboardShouldPersistTaps="handled"
        bounces={cartLength > 0}
      >
        <FlashList
          data={cartItems}
          keyExtractor={(item, index) => item?.id ?? `cart-item-${index}`}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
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
      </KeyboardAwareScrollView>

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
        onPress={handleSelectedLocation}
      />
    </View>
  );
};

export default Cart;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardScroll: {
    flexGrow: 1,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: METRICS.s(16),
    paddingBottom: METRICS.s(120),
    alignItems: 'stretch',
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
