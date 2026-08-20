import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  FlatList,
  TouchableWithoutFeedback,
} from 'react-native';
import React from 'react';
import { SearchBar } from '../Common';
import { useTranslation } from 'react-i18next';
import { COLORS, METRICS, Typography } from '../../Config/AppStyling';
import { CONSTANTS } from '../../Config';

const LocationModal = ({ visible, data, onClose, onPress }) => {
  const { t } = useTranslation();
  //console.log('Data: ', data);

  return (
    <Modal visible={visible} transparent={true} animationType="fade">
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableWithoutFeedback>
          <View style={styles.container}>
            <View style={styles.searchBar}>
              <SearchBar />
            </View>

            <View style={styles.addresses}>
              <FlatList
                data={data}
                keyExtractor={item =>
                  item?.id?.toString() ?? Math.random().toString()
                }
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => {
                  const addressString = [
                    item?.address,
                    item?.city,
                    item?.state,
                    item?.country,
                    item?.pincode,
                  ].join(', ');

                  return (
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => onPress(item)}
                    >
                      <Text style={styles.locationText}>
                        {addressString ||
                          CONSTANTS.PLACEHOLDERS.DELIVERYADDRESS}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </TouchableOpacity>
    </Modal>
  );
};

export default LocationModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.OVERLAY,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '85%',
    height: '20%',
    backgroundColor: COLORS.BLUE,
    borderRadius: METRICS.ms(14),
    paddingBottom: METRICS.s(10),
    overflow: 'hidden',
  },
  searchBar: {
    marginTop: METRICS.s(12),
    marginHorizontal: METRICS.s(10),
  },
  addresses: {
    flex: 1,
    marginTop: METRICS.s(8),
    paddingHorizontal: METRICS.s(20),
  },
  locationText: {
    color: COLORS.WHITE,
    fontSize: Typography.fontSizes.fs14,
    fontFamily: Typography.fontFamily.Primary.SemiBold,
    paddingVertical: METRICS.s(6),
  },
});
