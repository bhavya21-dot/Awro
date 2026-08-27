import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const TABS = [i18nKey.TABS.CURRENT, i18nKey.TABS.MARKET, i18nKey.TABS.PAST];

const HeaderTab = ({ activeTab, setActiveTab }) => {
  const { t } = useTranslation();
  //console.log('TABS: ', TABS);
  return (
    <View style={styles.container}>
      {TABS.map(tab => {
        const isActive = activeTab === tab;
        return (
          <TouchableOpacity
            activeOpacity={0.8}
            key={tab}
            style={styles.tab}
            onPress={() => setActiveTab(tab)}
          >
            <View style={styles.tabContent}>
              <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                {t(tab)}
              </Text>

              {isActive && <View style={styles.activeIndicator} />}
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default HeaderTab;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '100%',
    height: METRICS.s(60),
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: METRICS.s(26),
    borderBottomColor: COLORS.WHITE,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  tab: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContent: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  tabText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs15,
    fontFamily: Typography.fontFamily.Primary.Medium,
    textAlign: 'center',
    maxWidth: METRICS.s(100),
  },
  activeTabText: {
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    left: 0,
    alignSelf: 'stretch',
    height: METRICS.s(4),
    backgroundColor: COLORS.ACCENT,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
});
