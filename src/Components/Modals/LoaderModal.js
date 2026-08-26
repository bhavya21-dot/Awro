import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { i18nKey } from '../../i18n/locales/keys';

const LoaderModal = ({ visible, message }) => {
  const { t } = useTranslation();
  return (
    <Modal visible={visible} transparent={true} animationType="fade">
      <TouchableOpacity style={styles.overlay} activeOpacity={1}>
        <View style={styles.container} pointerEvents="none">
          <ActivityIndicator size="large" color={COLORS.WHITE} />
          <Text style={styles.message}>
            {message ?? t(i18nKey.MSG.LOADING)}
          </Text>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

export default LoaderModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.OVERLAY,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: COLORS.ACCENT,
    padding: METRICS.s(12),
    width: '26%',
    height: '11%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: METRICS.s(13),
    borderRadius: METRICS.s(14),
  },
  message: {
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    color: COLORS.WHITE,
  },
});
