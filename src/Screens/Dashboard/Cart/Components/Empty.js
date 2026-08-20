import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { COLORS, METRICS, Typography } from '../../../../Config/AppStyling';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../../../i18n/locales/keys';

const Empty = () => {
  const { t } = useTranslation();
  return (
    <View style={styles.container}>
      <Text style={styles.emptyText}>{t(i18nKey.MSG.EMPTYCART)}</Text>
      <Text style={[styles.emptyText, styles.emptySubtitle]}>
        {t(i18nKey.MSG.EMPTYSUB)}
      </Text>
    </View>
  );
};

export default Empty;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs16,
    fontFamily: Typography.fontFamily.Primary.Bold,
  },
  emptySubtitle: {
    marginTop: METRICS.s(15),
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },
});
