import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BackgroundGeolocation from 'react-native-background-geolocation';
import { METRICS, COLORS, Typography } from '../../Config/AppStyling';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const LiveTracking = () => {
  const { t } = useTranslation();
  const [tracking, setTracking] = useState(false);
  const [routeCoordinates, setRouteCoordinates] = useState([]);
  const [routes, setRoutes] = useState([]);

  useEffect(() => {
    const onLocationSubscription = BackgroundGeolocation.onLocation(
      location => {
        const newCoords = {
          lat: location.coords.latitude,
          long: location.coords.longitude,
          timestamp: location.timestamp,
        };
        // console.log(
        //   '[Background Location Captured]:',
        //   newCoords.lat,
        //   newCoords.long,
        // );
        setRouteCoordinates(prev => [...prev, newCoords]);
      },
      error => {
        console.log('[Location Error]:', error);
      },
    );

    BackgroundGeolocation.ready({
      geolocation: {
        desiredAccuracy: BackgroundGeolocation.DesiredAccuracy.High,
        distanceFilter: 0,
        locationUpdateInterval: 2000,
        fastestLocationUpdateInterval: 1000,
      },
      app: {
        stopOnTerminate: false,
        startOnBoot: true,
        enableHeadless: true,
      },
      // notification: {
      //   title: 'Route Tracking Active',
      //   text: 'Recording your route in the background...',
      //   color: COLORS.ACCENT,
      //   priority: BackgroundGeolocation.NotificationPriority.High,
      //   channelName: 'Location tracking service',
      // },
    });

    return () => {
      onLocationSubscription.remove();
    };
  }, []);

  const start = async () => {
    setRouteCoordinates([]);
    setTracking(true);

    const state = await BackgroundGeolocation.start();
    //.log('Tracking started native state:', state.enabled);
  };

  const stop = async () => {
    await BackgroundGeolocation.stop();
    setTracking(false);

    setRouteCoordinates(prev => {
      if (prev.length > 0) {
        const routeEntry = {
          routeId: `Route-${Math.random().toFixed(4)}`,
          name: `Route ${routes.length + 1}`,
          startPoint: prev[0],
          endPoint: prev[prev.length - 1],
          totalCoords: prev.length,
          coordinates: prev,
        };
        setRoutes(prev => [...prev, routeEntry]);
      }
      return [];
    });
  };

  const reset = () => {
    setRoutes([]);
    setRouteCoordinates([]);
  };

  const disable = !!tracking;
  const stopDisable = !tracking;

  const renderRoutes = useCallback(
    ({ item }) => (
      <View style={styles.routeCard}>
        <Text style={styles.routeName}>{item.name}</Text>
        <View style={styles.startEndContainer}>
          <Text style={styles.startText}>
            Start: {item.startPoint?.lat.toFixed(6)},
            {item.startPoint?.long.toFixed(6)}
          </Text>
          <Text style={styles.endText}>
            End: {item.endPoint?.lat.toFixed(6)},
            {item.endPoint?.long.toFixed(6)}
          </Text>
        </View>

        <FlatList
          data={item.coordinates}
          keyExtractor={(notUsed, index) => `${item.routeId}-coord-${index}`}
          renderItem={({ item: coord, index }) => (
            <Text style={styles.coordText}>
              P{index + 1}: {coord.lat.toFixed(6)}, {coord.long.toFixed(6)}
            </Text>
          )}
          style={styles.coordsContainer}
          nestedScrollEnabled
          showsVerticalScrollIndicator={false}
        />
      </View>
    ),
    [],
  );

  return (
    <SafeAreaView style={styles.safe}>
      <TouchableOpacity
        style={[styles.applyBtn, disable && styles.disableBtn]}
        onPress={start}
        disabled={disable}
      >
        <Text style={styles.applyText}>
          {disable
            ? t(i18nKey.TITLES.TRACKINGPOINTS, {
                points: routeCoordinates.length,
              })
            : t(i18nKey.BUTTONS.START)}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.applyBtn, stopDisable && styles.disableBtn]}
        onPress={stop}
        disabled={stopDisable}
      >
        <Text style={styles.applyText}>{t(i18nKey.BUTTONS.STOP)}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.applyBtn, disable && styles.disableBtn]}
        onPress={reset}
        disabled={disable}
      >
        <Text style={styles.applyText}>{t(i18nKey.BUTTONS.RESET)}</Text>
      </TouchableOpacity>

      <Text style={styles.title}>{t(i18nKey.TITLES.ROUTES)}</Text>

      <FlatList
        data={routes}
        keyExtractor={item => item.routeId}
        renderItem={renderRoutes}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        style={styles.width}
      />
    </SafeAreaView>
  );
};

export default LiveTracking;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    paddingHorizontal: METRICS.s(20),
    paddingTop: METRICS.s(10),
    alignItems: 'center',
  },
  applyBtn: {
    width: '60%',
    backgroundColor: COLORS.ACCENT,
    paddingHorizontal: METRICS.s(20),
    paddingVertical: METRICS.s(10),
    borderRadius: METRICS.ms(20),
    marginBottom: METRICS.s(12),
  },
  disableBtn: {
    backgroundColor: COLORS.GRAY_350,
  },
  applyText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs12,
    fontFamily: Typography.fontFamily.Primary.Medium,
    textAlign: 'center',
  },
  title: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs18,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    marginTop: METRICS.s(10),
    marginBottom: METRICS.s(10),
  },
  listContainer: {
    paddingBottom: METRICS.s(40),
  },
  routeCard: {
    backgroundColor: COLORS.WHITE_OPAC14,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.WHITE_OPAC26,
    marginBottom: METRICS.s(15),
  },
  routeName: {
    color: COLORS.ACCENT,
    fontSize: Typography.fontSizes.fs15,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },
  startEndContainer: {
    marginVertical: METRICS.s(8),
    padding: 8,
    backgroundColor: COLORS.BLACK_OPAC33,
    borderRadius: 8,
  },
  startText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs12,
    fontFamily: Typography.fontFamily.Primary.Medium,
  },
  endText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs12,
    fontFamily: Typography.fontFamily.Primary.Medium,
    marginTop: 4,
  },
  coordsContainer: {
    marginTop: METRICS.s(4),
    maxHeight: METRICS.s(100),
  },
  coordText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs11,
    fontFamily: Typography.fontFamily.Primary.Regular,
  },
  width: {
    width: '100%',
  },
});
