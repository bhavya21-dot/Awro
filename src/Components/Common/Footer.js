import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { COLORS, Typography } from '../../Config/AppStyling';
import { ICONS } from '../../Config';

const Footer = ({ text, type }) => {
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

      {/* Links */}
      <View style={styles.legalLinksRow}>
        <TouchableOpacity>
          <Text style={styles.legalText}>Privacy Policy</Text>
        </TouchableOpacity>
        <Text style={styles.legalDivider}>|</Text>
        <TouchableOpacity>
          <Text style={styles.legalText}>Terms of Use</Text>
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
    gap: 16,
    marginBottom: 35,
  },

  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  footerText: {
    color: '#E1F1FF',
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.Medium,
  },
  createBtnText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs13,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    //fontWeight: 'bold',
  },
  legalLinksRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 15,
  },
  legalText: {
    color: '#E1F1FF',
    fontSize: Typography.fontSizes.fs12,
    fontFamily: Typography.fontFamily.Primary.Medium,
    textDecorationLine: 'underline',
  },
  legalDivider: {
    color: '#E1F1FF',
    fontSize: 13,
  },
});
