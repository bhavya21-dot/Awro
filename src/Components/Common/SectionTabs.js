import React, { memo } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config/Constants';

const SectionsTabs = ({
  option1,
  option2,
  activeTab,
  setActiveTab,
  filterCount = 0,
  sortCount = 0,
  icon = true,
}) => {
  return (
    <View style={styles.tabsContainer}>
      <TouchableOpacity
        style={[
          styles.tabButton,
          activeTab === option1 ? styles.activeTab : styles.inactiveTab,
          styles.leftTabRadius,
        ]}
        activeOpacity={0.9}
        onPress={() => setActiveTab(option1)}
      >
        <View style={styles.tabContentRow}>
          <Text
            style={[
              styles.tabText,
              activeTab === option1
                ? styles.activeTabText
                : styles.inactiveTabText,
            ]}
          >
            {option1}
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.tabButton,
          activeTab === option2 ? styles.activeTab : styles.inactiveTab,
          styles.rightTabRadius,
        ]}
        activeOpacity={0.9}
        onPress={() => setActiveTab(option2)}
      >
        <View style={styles.tabContentRow}>
          <Text
            style={[
              styles.tabText,
              activeTab === option2
                ? styles.activeTabText
                : styles.inactiveTabText,
            ]}
          >
            {option2}
          </Text>

          {sortCount > 0 && (
            <LinearGradient
              colors={[COLORS.GRADIENT_1, COLORS.GRADIENT_2, COLORS.GRADIENT_3]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.badgeGradient}
            >
              <Text style={styles.badgeText}>{sortCount}</Text>
            </LinearGradient>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default SectionsTabs;

const styles = StyleSheet.create({
  tabsContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    width: '100%',
    height: METRICS.s(48),
    backgroundColor: COLORS.WHITE_OPAC40,
    borderRadius: METRICS.ms(16),
    padding: METRICS.ms(3),
    marginBottom: METRICS.s(14),
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: METRICS.s(8),
    shadowOpacity: 1,
    borderColor: COLORS.BLACK,
    borderWidth: StyleSheet.hairlineWidth,
  },
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  leftTabRadius: {
    borderTopLeftRadius: METRICS.ms(13),
    borderBottomLeftRadius: METRICS.s(13),
    borderTopRightRadius: METRICS.ms(13),
    borderBottomRightRadius: METRICS.ms(13),
  },
  rightTabRadius: {
    borderTopRightRadius: METRICS.s(13),
    borderBottomRightRadius: METRICS.s(13),
    borderTopLeftRadius: METRICS.s(13),
    borderBottomLeftRadius: METRICS.s(13),
  },
  activeTab: {
    backgroundColor: COLORS.ACCENT,
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 3,
  },
  inactiveTab: {
    backgroundColor: 'transparent',
  },
  tabContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconSpacing: {
    marginRight: METRICS.s(6),
  },
  tabText: {
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    letterSpacing: 0.3,
  },
  activeTabText: {
    color: COLORS.WHITE,
  },
  inactiveTabText: {
    color: COLORS.WHITE_OPAC90,
  },
  badgeGradient: {
    width: METRICS.s(18),
    height: METRICS.s(18),
    borderRadius: METRICS.ms(9),
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: METRICS.s(6),
  },
  badgeText: {
    color: COLORS.WHITE,
    fontSize: METRICS.ms(11),
    fontWeight: '700',
    lineHeight: METRICS.s(14),
    textAlign: 'center',
  },
});
