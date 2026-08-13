import { StyleSheet, Alert, FlatList, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader, SectionTabs } from '../../../Components/Common';
import Item from '../../../Components/RenderItems/Item';
import { useDispatch, useSelector } from 'react-redux';
import {
  addToCartRequest,
  getProductRequest,
  resetCart,
} from '../../../Redux/Slices/ProductSlice';
import { COLORS, METRICS, Typography } from '../../../Config/AppStyling';
import { i18nKey } from '../../../i18n/locales/keys';
import { useTranslation } from 'react-i18next';

const Home = () => {
  const { t } = useTranslation();
  //console.log('Token on Home: ', GLOBAL.userToken);
  const dispatch = useDispatch();
  const { getProductRes, cartRes } = useSelector(state => state.product);
  const [productsArray, setProductsArray] = useState([]);
  //console.log(productsArray);
  const [activeTab, setActiveTab] = useState('Current');

  useEffect(() => {
    dispatch(getProductRequest());
  }, [dispatch]);

  useEffect(() => {
    if (!getProductRes) return;

    const { status, response } = getProductRes;
    //console.log('Response on Home: ', response);

    if (response?.data) {
      setProductsArray(response?.data);
    }
  }, [getProductRes]);

  const addToCart = item => {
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
    dispatch(addToCartRequest(payload));
  };

  useEffect(() => {
    if (!cartRes) return;

    const { status, response } = cartRes;
    //console.log('Cart Response: ', response);

    if (response?.data) {
      Alert.alert('Success', 'Item added to cart');
    }
    dispatch(resetCart());
  }, [cartRes, dispatch]);

  const renderItem = ({ item }) => {
    return <Item item={item} onAddToCart={() => addToCart(item)} />;
  };
  return (
    <SafeAreaView style={styles.safe}>
      <AppHeader />

      <View style={{ paddingHorizontal: METRICS.s(8) }}>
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
        columnWrapperStyle={styles.row}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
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
});
