import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import TabBarBg from './TabBarBg';
import { COLORS, METRICS } from '../../Config/AppStyling';
import { ICONS } from '../../Config';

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

const BottomBar = ({ state, descriptors, navigation }) => {
  return (
    <View style={styles.container}>
      <TabBarBg />
      <TouchableOpacity
        style={styles.centerButtonWrapper}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('Cart')}
      >
        <Image source={ICONS.SELECTCART} resizeMode="contain" />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>1</Text>
        </View>
      </TouchableOpacity>
      <View style={styles.tabItemsContainer}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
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

          let iconName = 'home-sharp';
          if (route.name === 'Orders') {
            iconName = 'receipt-sharp';
          }
          if (route.name === 'Chat') iconName = 'chatbubble-ellipses-sharp';
          if (route.name === 'Profile') iconName = 'person-sharp';

          if (route.name === 'Cart') {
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
    bottom: 20,
    left: 0,
    right: 0,
    height: METRICS.s(70),
    backgroundColor: 'transparent',
  },
  tabItemsContainer: {
    flexDirection: 'row',
    height: 70,
    alignItems: 'center',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  emptySpace: {
    flex: 1,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 12,
    width: 20,
    height: 3,
    backgroundColor: COLORS.ACCENT,
    borderRadius: 2,
  },
  centerButtonWrapper: {
    position: 'absolute',
    top: -38,
    alignSelf: 'center',
    zIndex: 10,
    elevation: 8,
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  centerButtonGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    top: 16,
    right: 12,
    backgroundColor: COLORS.RED,
    borderRadius: 11,
    minWidth: 22,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: COLORS.WHITE,
    fontSize: 10,
    fontWeight: 'bold',
  },
});
