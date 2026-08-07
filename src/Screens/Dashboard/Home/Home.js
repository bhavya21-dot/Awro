import { StyleSheet, Alert, FlatList } from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../../../Components/Common';
import Item from '../../../Components/RenderItems/Item';
import { useDispatch, useSelector } from 'react-redux';
import {
  addToCartRequest,
  getProductRequest,
  resetCart,
} from '../../../Redux/Slices/ProductSlice';

const Home = () => {
  //console.log('Token on Home: ', GLOBAL.userToken);
  const dispatch = useDispatch();
  const { getProductRes, cartRes } = useSelector(state => state.product);
  const [productsArray, setProductsArray] = useState([]);
  //console.log(productsArray);

  useEffect(() => {
    dispatch(getProductRequest());
  }, [dispatch]);

  useEffect(() => {
    if (!getProductRes) return;

    const { status, response } = getProductRes;
    console.log('Response on Home: ', response);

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
          price: parseFloat(item.price),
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
    console.log('Cart Response: ', response);

    if (response?.data) {
      Alert.alert('Success', 'Item added to cart');
    }
    dispatch(resetCart());
  }, [cartRes, dispatch]);

  const renderItem = ({ item }) => {
    return <Item item={item} onAddToCart={() => addToCart(item)} />;
  };
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <AppHeader />

      <FlatList
        contentContainerStyle={styles.list}
        data={productsArray}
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
  list: {
    marginTop: 80,
    paddingBottom: 50,
  },
});
