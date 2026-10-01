import { StyleSheet, Alert, FlatList, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import React, { useCallback, useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader, Refresher, SectionTabs } from '../../../Components/Common';
import Item from '../../../Components/RenderItems/Item';
import { useDispatch, useSelector } from 'react-redux';
import {
  addToCartRequest,
  addToCartReset,
  getCartItemsRequest,
  getProductRequest,
} from '../../../Redux/Slices/ProductSlice';
import {
  AppStyle,
  COLORS,
  METRICS,
  Typography,
} from '../../../Config/AppStyling';
import { i18nKey } from '../../../i18n/locales/keys';
import { useTranslation } from 'react-i18next';
import { CONSTANTS } from '../../../Config';
import { LoaderModal } from '../../../Components/Modals';
import { useGetProductsQuery } from '../../../Redux/API';

const Home = () => {
  const { t } = useTranslation();
  //console.log('Token on Home: ', GLOBAL.userToken);
  const dispatch = useDispatch();
  const userToken = useSelector(state => state.auth.userToken);
  const {
    data: productResponse,
    isLoading: isProductLoading,
    isFetching: isProductFetching,
    error,
    isError,
    refetch,
  } = useGetProductsQuery(undefined, {
    skip: !userToken,
  });
  console.log('Error: ', error, isError);
  const { cartRes, cartLoaded } = useSelector(state => state.product);
  const productsArray = productResponse?.data || [];
  // const [visible, setVisible] = useState(false);
  //console.log(productsArray);
  const [activeTab, setActiveTab] = useState(t(i18nKey.TABS.CURRENT));
  // const [refreshing, setRefreshing] = useState(false);

  // useEffect(() => {
  //   dispatch(getProductRequest());
  // }, [dispatch]);

  const handleRefresh = () => {
    refetch();
  };

  // useEffect(() => {
  //   if (!cartLoaded) {
  //     dispatch(getCartItemsRequest());
  //   }
  // }, [cartLoaded, dispatch]);

  // ---------------------------------------------------------- Get Home Products --------------------------------------------------------------

  // useEffect(() => {
  //   const fetchHomeProducts = () => {
  //     if (!getProductRes) return;

  //     const { status, response } = getProductRes;
  //     //console.log('Response on Home: ', response);

  //     if (status === CONSTANTS.RESPONSE.NULL) {
  //       if (!refreshing) {
  //         setVisible(true);
  //       }
  //     }
  //     if (status === CONSTANTS.RESPONSE.SUCCESS) {
  //       setVisible(false);
  //       setRefreshing(false);
  //       setProductsArray(response?.data);
  //     }
  //     if (status === CONSTANTS.RESPONSE.FAILED) {
  //       setVisible(false);
  //       setRefreshing(false);
  //       console.log('Failed to get home products: ', response);
  //     }
  //   };
  //   fetchHomeProducts();
  // }, [getProductRes]);

  // -------------------------------------------------------- X ------------------------------------------------------------------------------

  // --------------------------------------------------- Add To Cart -------------------------------------------------------------------------

  const addToCart = useCallback(
    item => {
      const payload = {
        items: [
          {
            foodId: item.id,
            itemCount: 1,
            price: Number(item.price.slice(1)),
            businessId: 4,
            businessProductId: 20,
            scheduleDateId: 12,
            scheduleDate: '2026-03-15',
          },
        ],
      };
      dispatch(
        addToCartRequest({
          request: payload,
          product: item,
        }),
      );
    },
    [dispatch],
  );

  // -------------------------------------------------------- X ------------------------------------------------------------------------------

  // ------------------------------------------ Get Cart Items (For Badge Count) -------------------------------------------------------------

  useEffect(() => {
    const checkAddToCartResponse = () => {
      if (!cartRes) return;

      const { status, response } = cartRes;
      //console.log('Cart Response: ', response);

      if (status === CONSTANTS.RESPONSE.NULL) {
        //setVisible(true);
      }

      if (status === CONSTANTS.RESPONSE.SUCCESS) {
        Alert.alert(
          t(i18nKey.ALERTS.ADDEDTOCART),
          t(i18nKey.ALERTS.ADDEDTOCARTMSG),
        );
        dispatch(addToCartReset());
        //setVisible(false);
        return;
      } else if (status === CONSTANTS.RESPONSE.FAILED) {
        Alert.alert(
          t(i18nKey.ALERTS.FAILADDTOCART),
          t(i18nKey.ALERTS.FAILADDTOCARTMSG),
        );
        dispatch(addToCartReset());
        //setVisible(false);
        return;
      }
    };
    checkAddToCartResponse();
  }, [cartRes, dispatch]);

  // ------------------------------------------------------------ X --------------------------------------------------------------------------

  const renderItem = useCallback(
    ({ item }) => {
      return <Item item={item} onAddToCart={() => addToCart(item)} />;
    },
    [addToCart],
  );
  return (
    <SafeAreaView style={AppStyle.safe}>
      <AppHeader />

      <View style={styles.horizontalSpace}>
        <SectionTabs
          option1={t(i18nKey.TABS.CURRENT)}
          option2={t(i18nKey.TABS.MARKETPLACE)}
          setActiveTab={setActiveTab}
          activeTab={activeTab}
        />
      </View>

      <Text style={styles.titleText}>{t(i18nKey.TEXTS.WHATSONMIND)}</Text>

      <FlatList
        contentContainerStyle={styles.list}
        data={productsArray}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        refreshControl={
          <Refresher refreshing={isProductFetching} onRefresh={handleRefresh} />
        }
      />
      {/* <View style={{ flex: 1 }}>
        <FlashList
          contentContainerStyle={styles.list}
          data={productsArray}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          refreshControl={
            <Refresher refreshing={refreshing} onRefresh={handleRefresh} />
          }
        />
      </View> */}

      <LoaderModal visible={isProductLoading} />
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  list: {
    marginTop: METRICS.s(20),
    paddingRight: METRICS.s(8),
    paddingBottom: METRICS.s(50),
  },
  row: {
    justifyContent: 'space-between',
  },
  titleText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.Bold,
    paddingHorizontal: METRICS.s(12),
  },
  horizontalSpace: {
    paddingHorizontal: METRICS.s(8),
  },
});
