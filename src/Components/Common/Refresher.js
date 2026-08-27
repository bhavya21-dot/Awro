import { RefreshControl, StyleSheet } from 'react-native';
import React from 'react';
import { COLORS } from '../../Config/AppStyling';

const Refresher = ({
  refreshing,
  onRefresh,
  tintColor = COLORS.ACCENT_LIGHT, // For iOS
  colors = [COLORS.ACCENT_LIGHT], // For Android
  progressBg = COLORS.WHITE_OPAC52, // For Android only (The white circle bg)
}) => {
  return (
    <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      tintColor={tintColor}
      colors={colors}
      progressBackgroundColor={progressBg}
    />
  );
};

export default Refresher;

const styles = StyleSheet.create({});
