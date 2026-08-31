import React, { useEffect, useState } from 'react';
import { Alert, Image, StyleSheet, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useDispatch, useSelector } from 'react-redux';
import { getOrderDetailsRequest } from '../../../Redux/Slices/ProductSlice';
import { CONSTANTS } from '../../../Config';
import { goBack } from '../../../Helpers/Navigation';
import { COLORS, METRICS, Typography } from '../../../Config/AppStyling';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../../i18n/locales/keys';
import { Button } from '../../../Components/Common';
import { LoaderModal } from '../../../Components/Modals';
import { OrderDetailFooter } from './Components';
import {
  formatDetailDate,
  formatDetailTime,
} from '../../../Helpers/FormatDateTime';

const OrderDetails = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { orderDetailRes } = useSelector(state => state.product);
  const [orderItems, setOrderItems] = useState(null);
  const [foodItems, setFoodItems] = useState([]);
  const [visible, setVisible] = useState(false);
  const date = formatDetailDate(orderItems?.scheduleDate);
  const time = formatDetailTime(orderItems?.scheduleTime);
  const location = orderItems?.deliveryLocation;
  const locationString = [
    location?.address,
    location?.city,
    location?.state,
    location?.country,
    location?.pincode,
  ].join(', ');

  useEffect(() => {
    dispatch(getOrderDetailsRequest());
  }, [dispatch]);

  useEffect(() => {
    const fetchDetails = () => {
      if (!orderDetailRes) return;
      const { status, response } = orderDetailRes;
      setOrderItems(response?.data);

      if (status === CONSTANTS.RESPONSE.NULL) {
        setVisible(true);
      }
      if (status === CONSTANTS.RESPONSE.SUCCESS) {
        const orderItemsRes = response?.data?.order_items || [];
        const food = orderItemsRes.map(order => order?.food_item);
        setFoodItems(food);
        setVisible(false);
      } else if (status === CONSTANTS.RESPONSE.FAILED) {
        Alert.alert(t(i18nKey.ALERTS.GETORDERDETAILSFAILED));
        setVisible(false);
        goBack();
      }
    };
    fetchDetails();
  }, [orderDetailRes]);

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Image
        source={{
          uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDduFw54H5IFfFDvng4Wws96yenR9yx_DZ0PFSul8mKg&s',
        }}
        resizeMode="cover"
        style={styles.image}
      />
      <View style={styles.itemDetails}>
        <Text style={styles.itemNameText}>{item?.name}</Text>
        <Text numberOfLines={1} style={styles.itemDescriptionText}>
          {item?.name}
        </Text>
      </View>
    </View>
  );

  const renderFooter = () => (
    <OrderDetailFooter
      orderItems={orderItems}
      t={t}
      locationString={locationString}
      date={date}
      time={time}
    />
  );
  return (
    <View style={styles.screen}>
      <FlashList
        bounces={false}
        data={foodItems}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={renderItem}
        ListFooterComponent={renderFooter}
      />

      <View style={styles.btnContainer}>
        <Button
          text={t(i18nKey.BUTTONS.REPORT)}
          style={styles.btnStyle}
          btnHeight={styles.btnHeight}
        />
      </View>

      {visible && <LoaderModal visible={visible} />}
    </View>
  );
};

export default OrderDetails;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  listContent: {
    paddingTop: METRICS.s(16),
  },
  itemContainer: {
    paddingHorizontal: METRICS.s(16),
    flexDirection: 'row',
    marginBottom: METRICS.s(12),
    alignItems: 'center',
  },
  image: {
    width: METRICS.s(52),
    height: METRICS.s(52),
    borderRadius: METRICS.s(10),
  },
  itemDetails: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: METRICS.s(14),
  },
  itemNameText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs15,
    fontFamily: Typography.fontFamily.Primary.Bold,
    marginBottom: METRICS.s(4),
  },
  itemDescriptionText: {
    color: COLORS.WHITE,
    opacity: 0.8,
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.Medium,
  },
  btnHeight: {
    height: METRICS.s(65),
  },
  btnStyle: {
    borderRadius: 0,
  },
  btnContainer: {
    height: METRICS.s(60),
  },
});
