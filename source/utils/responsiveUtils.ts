import { Dimensions, PixelRatio } from 'react-native';

let { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const widthPercentageToDP = (widthPercent: string | number): number => {
    // Parse string percentage input and convert it to number.
    const elemWidth = typeof widthPercent === 'number' ? widthPercent : parseFloat(widthPercent);

    return PixelRatio.roundToNearestPixel((screenWidth * elemWidth) / 100);
};

const heightPercentageToDP = (heightPercent: string | number): number => {
    // Parse string percentage input and convert it to number.
    const elemHeight = typeof heightPercent === 'number' ? heightPercent : parseFloat(heightPercent);

    return PixelRatio.roundToNearestPixel((screenHeight * elemHeight) / 100);
};


export {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
};
