import { FlatList, StyleSheet, View } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { CouponCard } from '../../../Components/RenderItems';
import { METRICS } from '../../../Config/AppStyling';
import { useDispatch, useSelector } from 'react-redux';
import {
  getCouponsRequest,
  setCouponData,
} from '../../../Redux/Slices/ProductSlice';
import { goBack } from '../../../Helpers/Navigation';
import { LoaderModal } from '../../../Components/Modals';
import { CONSTANTS } from '../../../Config';
import { FlashList } from '@shopify/flash-list';

const Coupon = () => {
  const dispatch = useDispatch();
  const { cartId, applyCoupRes, couponRes, couponData } = useSelector(
    state => state.product,
  );
  const [couponsData, setCouponsData] = useState([]);
  const [visible, setVisible] = useState(false);
  const data = couponsData.filter(
    coupon => Number(coupon?.discountValue) !== 100,
  );
  useEffect(() => {
    dispatch(getCouponsRequest());
  }, [dispatch]);

  // ---------------------------------------------------------- Coupon Response --------------------------------------------------------------

  useEffect(() => {
    const checkCouponResponse = () => {
      if (!couponRes) return;

      const { status, response } = couponRes;

      if (status === CONSTANTS.RESPONSE.NULL) {
        setVisible(true);
      } else if (status === CONSTANTS.RESPONSE.SUCCESS) {
        //console.log('Coupons: ', response?.data);
        setCouponsData(response?.data);
        //console.log('Fetched the data successfully');
        setVisible(false);
      } else if (status === CONSTANTS.RESPONSE.FAILED) {
        console.log('Unable to fetch the coupons: ', response);
        setVisible(false);
      }
    };
    checkCouponResponse();
  }, [couponRes]);

  // -------------------------------------------------------- X ------------------------------------------------------------------------------

  // --------------------------------------------------- Apply Coupon -----------------------------------------------------------------------

  const onApply = coupon => {
    if (Number(coupon?.discountValue) === 100) return;

    dispatch(setCouponData(coupon));
    goBack();
    // const payload = {
    //   couponCode: code,
    //   cartId: cartId,
    // };
    // dispatch(applyCouponRequest(payload));
  };

  // -------------------------------------------------------- X ------------------------------------------------------------------------------

  const renderCoupon = useCallback(
    ({ item }) => (
      <CouponCard
        item={item}
        onPress={() => onApply(item)}
        applied={
          couponData?.id === item.id || Number(item?.discountValue) === 100
        }
      />
    ),
    [couponData, onApply],
  );
  // useEffect(() => {
  //   if (!applyCoupRes) return;

  //   const { response } = applyCoupRes;

  //   if (response) {
  //     console.log('Applied the coupon: ', response);
  //   }
  // }, [applyCoupRes]);
  return (
    <>
      <View style={styles.container}>
        <FlashList
          data={data}
          bounces={false}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={renderCoupon}
          contentContainerStyle={styles.list}
        />
      </View>
      {visible && <LoaderModal visible={visible} />}
    </>
  );
};

export default Coupon;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: METRICS.s(8),
  },
  list: {
    paddingBottom: METRICS.s(10),
  },
});
