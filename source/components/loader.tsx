import React from 'react';
import {
  Image,
  Modal,
  StyleSheet,
  View,
  ViewStyle,
  ImageStyle,
  StatusBar,
} from 'react-native';
import FastImage, {ImageStyle as FastImageStyle} from 'react-native-fast-image';
import COLORS from '../utils/colors';
// Define interfaces for the component props
interface LoaderProps {
  loading: boolean;
}

const Loader: React.FC<LoaderProps> = ({loading}) => {
  return (
    <Modal transparent={true} animationType={'none'} visible={loading}>
      <StatusBar backgroundColor={COLORS.Red6} />
      <View style={styles.modalBackground}>
        <View style={styles.spinnerWrapper}>
          <View
            style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
            <FastImage
              style={styles.loaderImage}
              source={require('../assets/images/loader.gif')}
              resizeMode={FastImage.resizeMode.contain}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export const TabsLoader: React.FC<LoaderProps> = ({loading}) => {
  return (
    <>
      {loading && (
        <View style={styles.spinnerWrapper}>
          <View
            style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
            <Image
              source={require('../assets/images/loader.gif')}
              style={styles.loaderImage}
              resizeMode="contain"
            />
          </View>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'space-around',
    backgroundColor: '#00000040',
  } as ViewStyle,
  spinnerWrapper: {
    height: '15%',
    width: '35%',
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
  } as ViewStyle,
  loaderImage: {
    width: 100,
    height: 100,
  } as ImageStyle & FastImageStyle,
  spinner: {
    marginTop: 10,
  },
});

export default Loader;
