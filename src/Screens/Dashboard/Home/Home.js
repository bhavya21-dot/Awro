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

const FOOD_ITEMS = [
  {
    id: '1',
    title: 'Pumpkin Spice Overnight Oats',
    subtitle: 'Pumpkin Spice Ov...',
    price: '$20.00',
    image: {
      uri: 'https://static01.nyt.com/images/2016/09/27/dining/27COOKING-PUMPKIN-OATMEAL2/27COOKING-PUMPKIN-OATMEAL2-jumbo.jpg',
    },
  },
  {
    id: '2',
    title: 'Summer Watermelon Salad',
    subtitle: 'Summer Waterm...',
    price: '$15.00',
    image: {
      uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQto5KhBekZxUsSGS6_NUk6RsbRk_UGcqfxda_iZtizcNpsJb2tjZbZUI8&s=10',
    },
  },
  {
    id: '3',
    title: 'Quinoa Salad Bowl',
    subtitle: 'Quinoa Salad Bowl',
    price: '$12.00',
    image: {
      uri: 'https://therecipewell.com/wp-content/uploads/2019/07/Quinoa-Chickpea-Lemon-Dill-Salad-5.jpg',
    },
  },
];

const Home = () => {
  //console.log('Token on Home: ', GLOBAL.userToken);
  const dispatch = useDispatch();
  const { getProductRes, cartRes } = useSelector(state => state.product);
  const [productsArray, setProductsArray] = useState([]);
  //console.log(productsArray);

  // useEffect(() => {
  //   dispatch(getProductRequest());
  // }, [dispatch]);

  // useEffect(() => {
  //   if (!getProductRes) return;

  //   const { status, response } = getProductRes;
  //   console.log('Response on Home: ', response);

  //   if (response?.data) {
  //     setProductsArray(response?.data);
  //   }
  // }, [getProductRes]);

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
        data={FOOD_ITEMS}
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
  list: {
    marginTop: 80,
    paddingRight: 10,
    paddingBottom: 50,
  },
  row: {
    justifyContent: 'space-between',
  },
});
