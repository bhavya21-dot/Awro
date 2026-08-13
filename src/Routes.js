import React, { useEffect, useState } from 'react';
import {
  ImageBackground,
  StyleSheet,
  View,
  ActivityIndicator,
} from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { Login, ForgetPassword } from './Screens/Auth';
import { CONSTANTS } from './Config/Constants';
import { BottomBar, BackBtn } from './Components/Common';
import { Cart, Coupon } from './Screens/Dashboard/Cart';
import Profile from './Screens/Dashboard/Profile/Profile';
import Home from './Screens/Dashboard/Home/Home';
import Placeholder from './Screens/Placeholder';
import LiveTracking from './Screens/Dashboard/LiveTracking';
import { ICONS } from './Config';
import { COLORS, Typography } from './Config/AppStyling';
import { navigationRef } from './Helpers/Navigation';
import { useDispatch, useSelector } from 'react-redux';
import { reduxStorage } from './Redux/Storage';
import { setToken } from './Redux/Slices/AuthSlice';
import { GLOBAL } from './Helpers/Global';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();
const Root = createNativeStackNavigator();

const AuthStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name={CONSTANTS.NAV.LOGIN} component={Login} />
    <Stack.Screen name={CONSTANTS.NAV.FORGOTPASS} component={ForgetPassword} />
  </Stack.Navigator>
);

const BottomTabs = () => (
  <Tabs.Navigator
    screenOptions={{ headerShown: false }}
    tabBar={props => <BottomBar {...props} />}
  >
    <Tabs.Screen name={CONSTANTS.NAV.HOME} component={Home} />
    <Tabs.Screen name={CONSTANTS.NAV.ORDERS} component={Placeholder} />
    <Tabs.Screen name={CONSTANTS.NAV.CHAT} component={LiveTracking} />
    <Tabs.Screen
      name={CONSTANTS.NAV.PROFILE}
      component={Profile}
      options={{
        headerShown: true,
        headerStyle: { backgroundColor: 'transparent' },
        title: CONSTANTS.NAV.PROFILE,
        headerTintColor: COLORS.WHITE,
        headerTitleStyle: styles.headerStyles,
      }}
    />
  </Tabs.Navigator>
);

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: 'transparent',
  },
};

const Routes = () => {
  const dispatch = useDispatch();
  const token = useSelector(state => state.auth?.userToken);
  console.log('User token in Routes: ', token);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkToken = async () => {
      try {
        const savedToken = await reduxStorage.getItem('user-token');
        if (savedToken && !token) {
          dispatch(setToken(savedToken));
          GLOBAL.userToken = savedToken;
        }
      } catch (error) {
        console.log('Error verifying token: ', error);
      } finally {
        setLoading(false);
      }
    };
    checkToken();
  }, []);

  if (loading) {
    return (
      <View style={styles.indicator}>
        <ActivityIndicator size="large" color={COLORS.ACCENT} />
      </View>
    );
  }

  return (
    <ImageBackground
      source={ICONS.MAINBG}
      resizeMode="cover"
      style={styles.bgStyle}
    >
      <NavigationContainer ref={navigationRef} theme={navTheme}>
        <Root.Navigator
          screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: 'transparent' },
            sceneContainerStyle: { backgroundColor: 'transparent' },
          }}
          //initialRouteName={CONSTANTS.NAV.MAIN}
        >
          {/* <Root.Screen name={CONSTANTS.NAV.MAIN} component={BottomTabs} />
          <Root.Screen
            name={CONSTANTS.NAV.CART}
            component={Cart}
            options={{
              headerLeft: null,
              headerShown: true,
              headerShadowVisible: false,
              headerStyle: { backgroundColor: 'transparent' },
              title: 'Cart',
              headerTitleStyle: { color: COLORS.WHITE },
            }}
          />
          <Root.Screen
            name={CONSTANTS.NAV.COUPON}
            component={Coupon}
            options={{
              headerLeft: null,
              headerShown: true,
              headerShadowVisible: false,
              headerStyle: { backgroundColor: 'transparent' },
              title: CONSTANTS.NAV.COUPON,
              headerTitleStyle: { color: COLORS.WHITE },
            }}
          /> */}
          {Boolean(token) && GLOBAL.userToken ? (
            <>
              <Root.Screen name={CONSTANTS.NAV.MAIN} component={BottomTabs} />
              <Root.Screen
                name={CONSTANTS.NAV.CART}
                component={Cart}
                options={{
                  headerLeft: () => <BackBtn />,
                  headerShown: true,
                  headerShadowVisible: false,
                  headerStyle: { backgroundColor: 'transparent' },
                  title: CONSTANTS.NAV.CART,
                  headerTitleStyle: { color: COLORS.WHITE },
                }}
              />
              <Root.Screen
                name={CONSTANTS.NAV.COUPON}
                component={Coupon}
                options={{
                  headerLeft: () => <BackBtn />,
                  headerShown: true,
                  headerShadowVisible: false,
                  headerBackVisible: false,
                  headerStyle: { backgroundColor: 'transparent' },
                  title: CONSTANTS.NAV.COUPON,
                  headerTitleStyle: { color: COLORS.WHITE },
                }}
              />
            </>
          ) : (
            <Root.Screen name={CONSTANTS.NAV.AUTH} component={AuthStack} />
          )}
        </Root.Navigator>
      </NavigationContainer>
    </ImageBackground>
  );
};

export default Routes;

const styles = StyleSheet.create({
  bgStyle: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  headerStyles: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    fontWeight: 'condensed',
  },
  indicator: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.DARK_BLUE,
  },
});
