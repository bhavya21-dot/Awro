import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import TabBarBg from './TabBarBg';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { CONSTANTS, ICONS } from '../../Config';
import { useSelector } from 'react-redux';
import { navigate } from '../../Helpers/Navigation';

const TAB_ICONS = {
  Home: {
    active: ICONS.HOMESELECTED,
    inactive: ICONS.HOME,
  },
  Chat: {
    active: ICONS.CHATSELECTED,
    inactive: ICONS.CHAT,
  },
  Orders: {
    active: ICONS.ORDERSSELECTED,
    inactive: ICONS.ORDERS,
  },
  Profile: {
    active: ICONS.PROFILESELECTED,
    inactive: ICONS.PROFILE,
  },
};

const BottomBar = ({ state, navigation }) => {
  const { cartItems } = useSelector(state => state.product);
  //console.log('Cart Items on Tab Bar: ', cartItems);
  const count = cartItems.reduce(
    (sum, item) => sum + Number(item.itemCount || 0),
    0,
  );
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <TabBarBg />

      <TouchableOpacity
        style={styles.centerButtonWrapper}
        activeOpacity={0.85}
        onPress={() => navigate(CONSTANTS.NAV.CART)}
      >
        <Image
          source={ICONS.SELECTCART}
          resizeMode="contain"
          style={styles.cartIcon}
        />
        {count > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{count}</Text>
          </View>
        )}
      </TouchableOpacity>

      <View
        style={[styles.tabItemsContainer, { paddingBottom: insets.bottom }]}
      >
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          if (route.name === CONSTANTS.NAV.CART) {
            return <View key={route.key} style={styles.emptySpace} />;
          }

          const iconSource = isFocused
            ? TAB_ICONS[route.name]?.active
            : TAB_ICONS[route.name]?.inactive;

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              onPress={onPress}
              style={styles.tabButton}
            >
              <Image source={iconSource} resizeMode="contain" />
              {isFocused && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default BottomBar;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: METRICS.s(-30),
    left: 0,
    right: 0,
    height: METRICS.s(120),
    backgroundColor: 'transparent',
  },

  tabItemsContainer: {
    flexDirection: 'row',
    height: METRICS.s(110),
    alignItems: 'center',
    paddingHorizontal: METRICS.s(14),
  },

  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: METRICS.s(50),
  },

  tabIcon: {
    width: METRICS.s(22),
    height: METRICS.s(22),
  },

  emptySpace: {
    flex: 1,
  },

  activeIndicator: {
    position: 'absolute',
    bottom: METRICS.s(12),
    width: METRICS.s(20),
    height: METRICS.s(3),
    backgroundColor: COLORS.ACCENT,
    borderRadius: 2,
  },

  centerButtonWrapper: {
    position: 'absolute',
    top: METRICS.s(-26),
    alignSelf: 'center',
    width: METRICS.s(64),
    height: METRICS.s(64),
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },

  cartIcon: {
    width: METRICS.s(64),
    height: METRICS.s(64),
  },

  badge: {
    position: 'absolute',
    top: METRICS.s(14),
    right: METRICS.s(8),
    backgroundColor: COLORS.RED,
    borderRadius: METRICS.s(11),
    minWidth: METRICS.s(22),
    height: METRICS.s(22),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },

  badgeText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs11,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },
});
