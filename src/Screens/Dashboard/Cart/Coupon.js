import { FlatList, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { CouponCard } from '../../../Components/RenderItems';
import { METRICS } from '../../../Config/AppStyling';
import { useDispatch, useSelector } from 'react-redux';
import {
  applyCouponRequest,
  getCouponsRequest,
  setCouponData,
} from '../../../Redux/Slices/ProductSlice';
import { goBack } from '../../../Helpers/Navigation';
import { LoaderModal } from '../../../Components/Modals';

const Coupon = () => {
  const dispatch = useDispatch();
  const { cartId, applyCoupRes } = useSelector(state => state.product);
  const { couponRes } = useSelector(state => state.product);
  const [couponsData, setCouponsData] = useState([]);
  const [visible, setVisible] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    setVisible(true);
    dispatch(getCouponsRequest());
  }, [dispatch]);

  useEffect(() => {
    if (!couponRes) return;

    const { response } = couponRes;

    if (response?.data) {
      console.log('Coupons: ', response?.data);
      setCouponsData(response?.data);
      console.log('Fetched the data successfully');
      setVisible(false);
    } else {
      console.log('Unable to fetch the coupons: ', response);
    }
  }, [couponRes]);

  const onApply = coupon => {
    dispatch(setCouponData(coupon));
    goBack();
    // const payload = {
    //   couponCode: code,
    //   cartId: cartId,
    // };
    // dispatch(applyCouponRequest(payload));
  };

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
        <FlatList
          data={couponsData}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <CouponCard
              item={item}
              onPress={() => onApply(item)}
              applied={Number(item?.discountValue) === 100.0}
            />
          )}
          contentContainerStyle={styles.list}
        />
      </View>
      <LoaderModal visible={visible} />
    </>
  );
};

export default Coupon;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: METRICS.s(8),
  },
  list: {
    paddingBottom: METRICS.s(30),
  },
});
