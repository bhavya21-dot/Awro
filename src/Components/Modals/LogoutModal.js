import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  Modal,
  TouchableOpacity,
  Image,
} from 'react-native';
import React from 'react';
import { CONSTANTS, ICONS } from '../../Config';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { i18nKey } from '../../i18n/locales/keys';
import { useTranslation } from 'react-i18next';

const LogoutModal = ({ visible, onClose, onPress }) => {
  const { t } = useTranslation();
  return (
    <Modal
      visible={visible}
      onRequestClose={onClose}
      transparent={true}
      animationType="fade"
    >
      <TouchableOpacity
        style={styles.overlay}
        onPress={onClose}
        activeOpacity={1}
      >
        <TouchableOpacity activeOpacity={1} style={styles.modalWrapper}>
          <ImageBackground
            source={ICONS.MODALBACK}
            resizeMode="stretch"
            style={styles.container}
            imageStyle={styles.bgImage}
          >
            <View style={styles.content}>
              <Image
                source={ICONS.LOGOUTMODAL}
                resizeMode="contain"
                style={styles.logoutImg}
              />
              <Text style={styles.messageText}>{t(i18nKey.MSG.LOGOUT)}</Text>
            </View>

            <View style={styles.btnOptions}>
              <TouchableOpacity
                style={styles.btn}
                activeOpacity={0.8}
                onPress={onClose}
              >
                <Text style={styles.btnText}>{t(i18nKey.BUTTONS.CANCEL)}</Text>
              </TouchableOpacity>

              <Text style={styles.dividerText}>{CONSTANTS.TEXTS.DIVIDER}</Text>

              <TouchableOpacity
                style={styles.btn}
                activeOpacity={0.8}
                onPress={onPress}
              >
                <Text style={styles.btnText}>
                  {t(i18nKey.BUTTONS.LOGOUTMODAL)}
                </Text>
              </TouchableOpacity>
            </View>
          </ImageBackground>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

export default LogoutModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.OVERLAY,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalWrapper: {
    width: '85%',
  },
  container: {
    width: '100%',
    paddingTop: METRICS.s(30),
    alignItems: 'center',
    overflow: 'hidden',
  },
  bgImage: {
    borderRadius: METRICS.s(16),
  },
  content: {
    paddingHorizontal: METRICS.s(20),
    alignItems: 'center',
  },
  logoutImg: {
    width: METRICS.s(60),
    height: METRICS.s(60),
    alignSelf: 'center',
    marginBottom: METRICS.s(20),
  },
  messageText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.Medium,
    marginBottom: METRICS.s(24),
    textAlign: 'center',
  },
  btnOptions: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.WHITE,
    paddingVertical: METRICS.s(14),
  },
  btn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs15,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },
  dividerText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs18,
    opacity: 0.6,
  },
});
