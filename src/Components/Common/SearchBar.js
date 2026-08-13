import { StyleSheet, View, TextInput, Image } from 'react-native';
import React from 'react';
import { CONSTANTS, ICONS } from '../../Config';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { i18nKey } from '../../i18n/locales/keys';
import { useTranslation } from 'react-i18next';

const SearchBar = ({ search, setSearch }) => {
  const { t } = useTranslation();
  return (
    <View style={styles.searchRow}>
      <View style={styles.searchBar}>
        <Image source={ICONS.SEARCH} resizeMode="contain" style={styles.icon} />
        <TextInput
          style={styles.searchInput}
          placeholder={t(i18nKey.PLACEHOLDERS.SEARCHLOC)}
          placeholderTextColor={COLORS.WHITE}
          value={search}
          onChangeText={setSearch}
        />
      </View>
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  searchRow: {
    flexDirection: 'row',
    //marginBottom: METRICS.s(20),
    alignItems: 'center',
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    height: METRICS.s(44),
    backgroundColor: COLORS.WHITE_OPAC26,
    borderRadius: METRICS.ms(12),
    alignItems: 'center',
    paddingHorizontal: METRICS.s(16),
    marginRight: METRICS.s(12),
    opacity: 0.8,
  },
  icon: {
    width: METRICS.ms(21),
    height: METRICS.ms(21),
    marginRight: METRICS.s(10),
  },
  searchInput: {
    flex: 1,
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.Regular,
  },
});
