import React, { useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  Keyboard,
  Image,
  Alert,
} from 'react-native';
import { Input, Button, Footer } from '../../Components/Common';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppStyle, COLORS, METRICS, Typography } from '../../Config/AppStyling';
import LoaderModal from '../../Components/Modals/LoaderModal';
import { useDispatch, useSelector } from 'react-redux';
import {
  loginrequest,
  refreshTokenRequest,
  setToken,
} from '../../Redux/Slices/AuthSlice';
import { CONSTANTS, ICONS } from '../../Config';
import { reduxStorage } from '../../Redux/Storage/index';
import { useTranslation } from 'react-i18next';
import { i18nKey } from '../../i18n/locales/keys';
import { useLoginMutation } from '../../Redux/API';
import { GLOBAL } from '../../Helpers/Global';

const LoginScreen = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const { refreshRes } = useSelector(state => state.auth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const passwordRef = useRef(null);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  // const [visible, setVisible] = useState(false);

  useEffect(() => {
    dispatch(refreshTokenRequest());
  }, []);
  //console.log(refreshRes);

  useEffect(() => {
    if (!refreshRes) return;

    const { response } = refreshRes;

    //console.log('Refresh Token: ', response);
  }, [refreshRes]);

  const handleLogin = async () => {
    try {
      const response = await login({
        emailId: 'avc@narola.email',
        password: 'Pass@123',
        role: 1,
      }).unwrap();

      const userToken = response?.userToken;
      if (!userToken) {
        throw new Error('Login response did not include userToken');
      }

      GLOBAL.userToken = userToken;
      dispatch(setToken(userToken));

      if (rememberMe) {
        await reduxStorage.setItem('user-token', userToken);
      }
    } catch (error) {
      console.log('Login failed:', error?.status, error?.data);
      Alert.alert(t(i18nKey.ALERTS.LOGIN), t(i18nKey.ALERTS.LOGINTEXT));
    }
  };
  // useEffect(() => {
  //   if (!loginRes) return;

  //   const { status, response } = loginRes;

  //   if (!response) return;
  //   //console.log('Login Response: ', response);

  //   if (status === CONSTANTS.RESPONSE.NULL) {
  //     setVisible(true);
  //   } else if (status === CONSTANTS.RESPONSE.SUCCESS) {
  //     dispatch(setToken(response?.userToken));
  //     if (rememberMe) {
  //       reduxStorage.setItem('user-token', response?.userToken);
  //       console.log('Token saved in the device storage');
  //     }
  //   } else if (status === CONSTANTS.RESPONSE.FAILED) {
  //     Alert.alert(t(i18nKey.ALERTS.LOGIN), t(i18nKey.ALERTS.LOGINTEXT));
  //   }

  //   setVisible(false);
  // }, [loginRes]);

  return (
    <>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={AppStyle.safe}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Image source={ICONS.LOGO} resizeMode="cover" />

          <Text style={styles.headerSubtitle}>
            {t(i18nKey.TEXTS.ENTERCRED)}
          </Text>

          <View style={styles.formContainer}>
            <Input
              label={t(i18nKey.LABELS.EMAIL)}
              value={email}
              onChangeText={setEmail}
              returnKeyType="next"
              placeholder={t(i18nKey.PLACEHOLDERS.EMAIL)}
              placeholderTextColor={COLORS.GRAY_350}
              onSubmitEditing={() => passwordRef?.current?.focus()}
              autoFocus={true}
              iconName={ICONS.EMAIL}
            />

            <Input
              ref={passwordRef}
              label={t(i18nKey.LABELS.PASSWORD)}
              value={password}
              onChangeText={setPassword}
              placeholder={t(i18nKey.PLACEHOLDERS.PASSWORD)}
              returnKeyType="done"
              placeholderTextColor={COLORS.GRAY_350}
              onSubmitEditing={() => Keyboard.dismiss()}
              isPassword={true}
              passwordVisible={isPasswordVisible}
              setPasswordVisible={setIsPasswordVisible}
              secureTextEntry={!isPasswordVisible}
              iconName={ICONS.PASSWORD}
            />

            <View style={styles.optionsRow}>
              <TouchableOpacity
                style={styles.checkboxContainer}
                onPress={() => setRememberMe(!rememberMe)}
                activeOpacity={0.8}
              >
                <Image
                  source={rememberMe ? ICONS.REMEMBER : ICONS.NOTREMEMBER}
                  color={COLORS.WHITE}
                />
                <Text style={styles.rememberText}>
                  {t(i18nKey.LABELS.REMEMBER)}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity activeOpacity={0.8}>
                <Text style={styles.forgotText}>
                  {t(i18nKey.LABELS.FORGOT)}
                </Text>
              </TouchableOpacity>
            </View>

            <Button text={t(i18nKey.BUTTONS.LOGIN)} onPress={handleLogin} />

            <View style={styles.dividerContainer}>
              <Image source={ICONS.CONTINUE} resizeMode="cover" />
            </View>

            <Footer
              text={t(i18nKey.LABELS.NOACC)}
              type={t(i18nKey.LABELS.CREATEACC)}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
      <LoaderModal visible={isLoading} />
    </>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: METRICS.s(24),
    paddingVertical: METRICS.s(18),
    alignItems: 'center',
  },
  headerSubtitle: {
    marginTop: METRICS.s(48),
    color: COLORS.BLUE_WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.Medium,
    marginBottom: METRICS.s(30),
  },
  formContainer: {
    width: '100%',
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: METRICS.s(26),
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rememberText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    marginLeft: METRICS.s(6),
  },
  forgotText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },
  dividerContainer: {
    alignItems: 'center',
    marginTop: METRICS.s(1),
    marginBottom: METRICS.s(26),
  },
});
