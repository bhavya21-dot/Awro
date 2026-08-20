import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { CONSTANTS, ICONS } from '../../Config';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';

const Footer = ({ text, type }) => {
  const { t } = useTranslation();
  return (
    <>
      <View style={styles.socialRow}>
        <TouchableOpacity>
          <Image source={ICONS.GOOGLE} resizeMode="contain" />
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={ICONS.APPLE} resizeMode="contain" />
        </TouchableOpacity>
      </View>

      <View style={styles.footerRow}>
        <Text style={styles.footerText}>{text} </Text>
        <TouchableOpacity>
          <Text style={styles.createBtnText}>{type}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.legalLinksRow}>
        <TouchableOpacity>
          <Text style={styles.legalText}>{t(i18nKey.TEXTS.PRIVACYPOLICY)}</Text>
        </TouchableOpacity>
        <Text style={styles.legalDivider}>{CONSTANTS.TEXTS.DIVIDER}</Text>
        <TouchableOpacity>
          <Text style={styles.legalText}>{t(i18nKey.TEXTS.TERMSOFUSE)}</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default Footer;

const styles = StyleSheet.create({
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: METRICS.s(14),
    marginBottom: METRICS.s(33),
  },

  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: METRICS.s(18),
  },
  footerText: {
    color: COLORS.BLUE_WHITE,
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.Medium,
  },
  createBtnText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },
  legalLinksRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 15,
  },
  legalText: {
    color: COLORS.BLUE_WHITE,
    fontSize: Typography.fontSizes.fs12,
    fontFamily: Typography.fontFamily.Primary.Medium,
    textDecorationLine: 'underline',
  },
  legalDivider: {
    color: COLORS.BLUE_WHITE,
    fontSize: Typography.fontSizes.fs13,
  },
});
