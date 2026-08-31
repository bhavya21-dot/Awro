import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useDispatch, useSelector } from 'react-redux';
import { getOrderDetailsRequest } from '../../../Redux/Slices/ProductSlice';
import { CONSTANTS } from '../../../Config';
import { goBack } from '../../../Helpers/Navigation';
import { COLORS, METRICS, Typography } from '../../../Config/AppStyling';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../../i18n/locales/keys';
import { Button } from '../../../Components/Common';

const OrderDetails = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { orderDetailRes } = useSelector(state => state.product);
  const [orderItems, setOrderItems] = useState(null);
  const [foodItems, setFoodItems] = useState([]);

  useEffect(() => {
    dispatch(getOrderDetailsRequest());
  }, [dispatch]);

  useEffect(() => {
    if (!orderDetailRes) return;
    const { status, response } = orderDetailRes;
    setOrderItems(response?.data);

    if (status === CONSTANTS.RESPONSE.SUCCESS) {
      const orderItemsRes = response?.data?.order_items || [];
      const food = orderItemsRes.map(order => order?.food_item);
      setFoodItems(food);
    } else if (status === CONSTANTS.RESPONSE.FAILED) {
      Alert.alert('Failed to get order details');
      goBack();
    }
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
    <View style={styles.footerContainer}>
      <View style={styles.divider} />

      <View style={styles.sectionHeader}>
        <Text style={styles.headerTitle}>{t(i18nKey.TITLES.SUMMARY)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>{t(i18nKey.LABELS.PRODUCTTOTAL)}</Text>
        <Text style={styles.value}>${orderItems?.amount}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>{t(i18nKey.TITLES.DELIVERYCHARGE)}</Text>
        <Text style={styles.value}>${orderItems?.deliveryCharge}</Text>
      </View>

      <View style={styles.dashedDivider} />

      <View style={styles.row}>
        <Text style={styles.totalLabel}>{t(i18nKey.TITLES.TOTAL)}</Text>
        <Text style={styles.totalValue}>${orderItems?.totalAmount}</Text>
      </View>

      <View style={styles.dashedDivider} />

      <View style={styles.sectionHeader}>
        <Text style={styles.headerTitle}>{t(i18nKey.TITLES.ODERDETAIL)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>{t(i18nKey.LABELS.ORDERID)}</Text>
        <Text style={styles.value}>#{orderItems?.orderNumber}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>{t(i18nKey.LABELS.ADDRESS)}</Text>
        <Text style={[styles.value, styles.addressText]}>
          {orderItems?.address}
        </Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>{t(i18nKey.LABELS.ORDERTIME)}</Text>
        <Text style={styles.value}>{orderItems?.createdAt}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.sectionHeader}>
        <Text style={styles.headerTitle}>{t(i18nKey.TITLES.NOTE)}</Text>
      </View>
      <Text style={styles.noteText}>{orderItems?.note}</Text>
    </View>
  );

  return (
    <View style={styles.screen}>
      <FlashList
        data={foodItems}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={renderItem}
        estimatedItemSize={60}
        ListFooterComponent={renderFooter}
      />

      <Button text={t(i18nKey.BUTTONS.REPORT)} />
    </View>
  );
};

export default OrderDetails;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: METRICS.s(16),
    paddingTop: METRICS.s(16),
    paddingBottom: METRICS.s(20),
  },
  itemContainer: {
    flexDirection: 'row',
    marginBottom: METRICS.s(16),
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
    fontFamily: Typography.fontFamily.Primary.Regular,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: COLORS.WHITE,
    marginVertical: METRICS.s(16),
  },
  dashedDivider: {
    borderWidth: 0.5,
    borderColor: COLORS.WHITE,
    borderStyle: 'dashed',
    marginVertical: METRICS.s(14),
  },
  footerContainer: {
    marginTop: METRICS.s(8),
  },
  sectionHeader: {
    marginBottom: METRICS.s(12),
  },
  headerTitle: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.Bold,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: METRICS.s(10),
    alignItems: 'flex-start',
  },
  label: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.Medium,
    opacity: 0.9,
  },
  value: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.Bold,
  },
  totalLabel: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.Bold,
  },
  totalValue: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.Bold,
  },
  addressText: {
    flex: 1,
    textAlign: 'right',
    marginLeft: METRICS.s(20),
  },
  noteText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.Regular,
    opacity: 0.8,
  },
  reportButton: {
    backgroundColor: '#C5932B',
    paddingVertical: METRICS.s(16),
    alignItems: 'center',
    justifyContent: 'center',
  },
  reportButtonText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.Bold,
  },
});
