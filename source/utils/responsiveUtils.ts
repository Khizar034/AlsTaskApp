import { Dimensions, PixelRatio } from 'react-native';

let { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const scale = screenWidth / 375; 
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

const normalize=(size:number)=> {
    const newSize = size * scale;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  }

export {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
    normalize
};
