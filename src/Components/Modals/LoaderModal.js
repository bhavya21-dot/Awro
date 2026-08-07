import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import React from 'react';
import { COLORS } from '../../Config/AppStyling';

const LoaderModal = ({ visible, message }) => {
  return (
    <Modal visible={visible} transparent={true} animationType="fade">
      <TouchableOpacity style={styles.overlay} activeOpacity={1}>
        <View style={styles.container}>
          <ActivityIndicator size="large" color={COLORS.WHITE} />
          <Text style={styles.message}>{message}</Text>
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
    backgroundColor: '#E5A22B',
    padding: 14,
    //flexDirection: 'row',
    width: '26%',
    height: '11%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 15,
    borderRadius: 16,
  },
  message: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.WHITE,
  },
});
