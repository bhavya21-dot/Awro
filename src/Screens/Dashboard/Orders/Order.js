import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { METRICS } from '../../../Config/AppStyling';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HeaderTab } from '../../../Components/Common';
import { OrderCard } from '../../../Components/RenderItems';
import { useDispatch, useSelector } from 'react-redux';
import { getOrdersRequest } from '../../../Redux/Slices/ProductSlice';
import { CONSTANTS } from '../../../Config';
import { LoaderModal } from '../../../Components/Modals';

const Order = () => {
  const dispatch = useDispatch();
  const { getOrderRes } = useSelector(state => state.product);
  const [orderList, setOrderList] = useState([]);
  const [visible, setVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('Current');

  useEffect(() => {
    dispatch(getOrdersRequest());
    //console.log('Dispatched');
  }, [dispatch]);

  useEffect(() => {
    const fetchOrdersList = () => {
      if (!getOrderRes) return;

      const { status, response } = getOrderRes;

      //console.log('Order List response: ', response);

      if (status === CONSTANTS.RESPONSE.NULL) {
        setVisible(true);
      }

      if (status === CONSTANTS.RESPONSE.SUCCESS) {
        const list = response?.data;
        setOrderList(list);
        setVisible(false);
      }
      if (status === CONSTANTS.RESPONSE.FAILED) {
        setVisible(false);
        Alert.alert('Failed to get orders list');
      }
    };
    fetchOrdersList();
  }, [getOrderRes]);

  const renderOrders = ({ item }) => <OrderCard item={item} />;
  return (
    <SafeAreaView style={styles.safe}>
      <HeaderTab activeTab={activeTab} setActiveTab={setActiveTab} />
      <FlatList
        data={orderList}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={renderOrders}
        contentContainerStyle={styles.scroll}
      />

      {visible && <LoaderModal visible={visible} />}
    </SafeAreaView>
  );
};

export default Order;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    height: '100%',
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: METRICS.s(16),
    paddingBottom: METRICS.s(100),
    paddingTop: METRICS.s(20),
    alignItems: 'stretch',
  },
});
