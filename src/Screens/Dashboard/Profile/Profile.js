import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import {
  AppStyle,
  COLORS,
  METRICS,
  Typography,
} from '../../../Config/AppStyling';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CONSTANTS, ICONS } from '../../../Config';
import { LoaderModal, LogoutModal } from '../../../Components/Modals';
import { useDispatch, useSelector } from 'react-redux';
import { logout, logoutRequest } from '../../../Redux/Slices/AuthSlice';
import { reduxStorage } from '../../../Redux/Storage';
import { GLOBAL } from '../../../Helpers/Global';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../../i18n/locales/keys';

const Profile = () => {
  const { t } = useTranslation();
  const { logoutRes } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const [logoutVisible, setLogoutVisible] = useState(false);
  const [visible, setVisible] = useState(false);

  const onClose = () => {
    setLogoutVisible(false);
  };

  const onLogout = () => {
    const payload = {};
    dispatch(logoutRequest(payload));
    //console.log('Dispatched logout');
  };

  // ---------------------------------------------------------- Logout Response --------------------------------------------------------------

  useEffect(() => {
    const checkLogoutResponse = () => {
      if (!logoutRes) return;

      const { status, response } = logoutRes;
      //console.log('Got the response: ', response);
      if (!response) return;

      if (status === CONSTANTS.RESPONSE.NULL) {
        setVisible(true);
      }
      if (status === CONSTANTS.RESPONSE.SUCCESS) {
        setVisible(false);
        reduxStorage.removeItem('user-token');
        GLOBAL.userToken = null;
        setLogoutVisible(false);
        dispatch(logout());
        //console.log('Success logout', response);
      }
      if (status === CONSTANTS.RESPONSE.FAILED) {
        setVisible(false);
        Alert.alert(t(i18nKey.ALERTS.LOGOUTFAIL));
        console.log('Failed logout', response);
        return;
      }
    };
    checkLogoutResponse();
  }, [logoutRes, dispatch]);

  // -------------------------------------------------------- X ------------------------------------------------------------------------------

  const handleLogout = () => {
    setLogoutVisible(true);
  };

  return (
    <SafeAreaView style={AppStyle.safe}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handleLogout}
        style={styles.logoutBtn}
      >
        <View style={styles.container}>
          <Image
            source={ICONS.LOGOUT}
            resizeMode="cover"
            style={styles.image}
          />
          <Text style={styles.title}>{t(i18nKey.BUTTONS.LOGOUT)}</Text>
        </View>
      </TouchableOpacity>
      <LogoutModal
        visible={logoutVisible}
        onClose={onClose}
        onPress={onLogout}
      />
      <LoaderModal visible={visible} />
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.GRAY_350,
    paddingHorizontal: METRICS.s(12),
    flexDirection: 'row',
  },
  title: {
    marginLeft: METRICS.s(10),
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.Regular,
  },
  image: {
    width: METRICS.s(20),
    height: METRICS.s(20),
    marginBottom: METRICS.s(5),
  },
  logoutBtn: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
  },
});
