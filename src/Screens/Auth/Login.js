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
} from 'react-native';
import { Input, Button, Footer } from '../../Components/Common';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, Typography } from '../../Config/AppStyling';
import LoaderModal from '../../Components/Modals/LoaderModal';
import { navigate } from '../../Helpers/Navigation';
import { CONSTANTS } from '../../Config/Constants';
import { useDispatch, useSelector } from 'react-redux';
import {
  loginrequest,
  refreshTokenRequest,
} from '../../Redux/Slices/AuthSlice';
import { ICONS } from '../../Config';
import { reduxStorage } from '../../Redux/Storage/index';

const LoginScreen = () => {
  const dispatch = useDispatch();
  const { refreshRes, loginRes } = useSelector(state => state.auth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const passwordRef = useRef(null);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    dispatch(refreshTokenRequest());
  }, []);
  //console.log(refreshRes);

  useEffect(() => {
    if (!refreshRes) return;

    const { status, response } = refreshRes;

    console.log('Refresh Token: ', response);
  }, [refreshRes]);

  const handleLogin = () => {
    const payload = {
      emailId: 'avc@narola.email',
      password: 'Pass@123',
      role: 1,
    };
    dispatch(loginrequest(payload));
  };
  useEffect(() => {
    if (!loginRes) return;

    const { status, response } = loginRes;

    if (response?.message.includes('success')) {
      if (rememberMe) {
        reduxStorage.setItem('user-token', response?.userToken);
      }
      navigate(CONSTANTS.NAV.MAIN);
    }
  }, [loginRes]);

  return (
    <>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Logo Section */}

          <Image source={ICONS.LOGO} resizeMode="cover" />

          <Text style={styles.headerSubtitle}>
            Enter credentials to continue
          </Text>

          <View style={styles.formContainer}>
            <Input
              label="Email ID"
              value={email}
              onChangeText={setEmail}
              returnKeyType="next"
              placeholder="Enter your email"
              placeholderTextColor={COLORS.GRAY_350}
              onSubmitEditing={() => passwordRef?.current?.focus()}
              autoFocus={true}
              iconName={ICONS.EMAIL}
            />

            <Input
              ref={passwordRef}
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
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
              >
                <Image
                  source={rememberMe ? ICONS.REMEMBER : ICONS.NOTREMEMBER}
                  color={COLORS.WHITE}
                />
                <Text style={styles.rememberText}>Remember me</Text>
              </TouchableOpacity>

              <TouchableOpacity>
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>
            </View>

            <Button text="Login" onPress={handleLogin} />

            <View style={styles.dividerContainer}>
              <Image source={ICONS.CONTINUE} resizeMode="cover" />
            </View>

            <Footer text="Don't have an account?" type="Create New" />
          </View>
        </ScrollView>
      </SafeAreaView>
      <LoaderModal visible={visible} message="Loading..." />
    </>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 28,
    paddingVertical: 20,
    alignItems: 'center',
  },
  headerSubtitle: {
    marginTop: 50,
    color: '#E1F1FF',
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.Medium,
    marginBottom: 35,
  },
  formContainer: {
    width: '100%',
  },
  label: {
    color: '#E1F1FF',
    fontSize: 14,
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.3)',
    paddingBottom: 8,
  },
  inputIcon: {
    marginRight: 10,
  },
  inputContainer: {
    flex: 1,
  },
  inputText: {
    color: '#ffffff',
    fontSize: 15,
  },
  placeholderText: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 15,
  },
  eyeIcon: {
    padding: 4,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rememberText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    marginLeft: 6,
  },
  forgotText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
  },
  loginBtnContainer: {
    borderRadius: 25,
    overflow: 'hidden',
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  loginGradient: {
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 25,
  },
  loginText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  dividerContainer: {
    alignItems: 'center',
    marginTop: 1,
    marginBottom: 30,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  dividerText: {
    color: '#E1F1FF',
    paddingHorizontal: 12,
    fontSize: 13,
  },
});
