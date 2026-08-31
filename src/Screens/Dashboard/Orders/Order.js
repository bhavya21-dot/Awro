import { Alert, StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import React, { useEffect, useState } from 'react';
import { METRICS } from '../../../Config/AppStyling';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HeaderTab, Refresher } from '../../../Components/Common';
import { OrderCard } from '../../../Components/RenderItems';
import { useDispatch, useSelector } from 'react-redux';
import { getOrdersRequest } from '../../../Redux/Slices/ProductSlice';
import { CONSTANTS } from '../../../Config';
import { LoaderModal } from '../../../Components/Modals';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../../i18n/locales/keys';
import { GLOBAL } from '../../../Helpers/Global';
import { navigate } from '../../../Helpers/Navigation';
const Order = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { getOrderRes } = useSelector(state => state.product);
  const [orderList, setOrderList] = useState([]);
  const [visible, setVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState(t(i18nKey.TABS.CURRENT));
  console.log('Active tab: ', activeTab);

  useEffect(() => {
    dispatch(getOrdersRequest());
    //console.log('Dispatched');
  }, [dispatch, activeTab]);

  const handleRefresh = () => {
    setRefreshing(true);
    dispatch(getOrdersRequest());
  };

  useEffect(() => {
    const fetchOrdersList = () => {
      if (!getOrderRes) return;

      const { status, response } = getOrderRes;

      //console.log('Order List response: ', response);

      if (status === CONSTANTS.RESPONSE.NULL) {
        if (!refreshing) {
          setVisible(true);
        }
      }

      if (status === CONSTANTS.RESPONSE.SUCCESS) {
        const list = response?.data;
        setOrderList(list);
        setVisible(false);
        setRefreshing(false);
      }
      if (status === CONSTANTS.RESPONSE.FAILED) {
        setVisible(false);
        setRefreshing(false);
        Alert.alert('Failed to get orders list');
      }
    };
    fetchOrdersList();
  }, [getOrderRes, refreshing]);

  const getOrderDetails = id => {
    GLOBAL.orderId = id;
    navigate(CONSTANTS.NAV.ORDERDETAILS);
  };
  console.log('Order ID: ', GLOBAL.orderId);

  const renderOrders = ({ item }) => (
    <OrderCard item={item} onPress={() => getOrderDetails(item?.id)} />
  );

  if (activeTab == 'tabs:past') {
    GLOBAL.isPast = true;
  }
  if (activeTab == 'tabs:current') {
    GLOBAL.isPast = false;
  }
  //console.log('Past Orders', GLOBAL.isPast);
  return (
    <SafeAreaView style={styles.safe}>
      <HeaderTab activeTab={activeTab} setActiveTab={setActiveTab} />
      <FlashList
        data={orderList}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={renderOrders}
        contentContainerStyle={styles.scroll}
        refreshControl={
          <Refresher refreshing={refreshing} onRefresh={handleRefresh} />
        }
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
