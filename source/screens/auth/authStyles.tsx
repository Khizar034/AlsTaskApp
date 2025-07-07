import {StyleSheet} from 'react-native';
import COLORS from '../../utils/colors';
import { wp,hp,normalize } from '../../utils/responsiveUtils';

const AuthStyles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp(3.73),
    position: 'relative',
    backgroundColor: COLORS.Gray4,
  },

  title: {
    fontSize: normalize(24),
    alignSelf: 'center',
    color: COLORS.Black,
    fontWeight: '500',
  },
  subTtile: {
    fontSize: normalize(14),
    alignSelf: 'center',
    color: COLORS.Gray2,
    // marginBottom:50
  },
  inputStyles: {
    backgroundColor: 'transparent',
    borderColor: COLORS.Gray3,
    borderWidth: wp(0.25),
    fontSize: normalize(12),
    height: hp(5.15),
// paddingHorizontal: wp(3.73),
borderRadius: wp(2.49),
marginVertical: hp(0.57),
  },





  rowContainerStyle:{          
    backgroundColor:'transparent',
    borderColor: COLORS.Gray3,
    height: hp(5.72),
    borderRadius: wp(2.49),
    borderWidth: wp(0.25),              
  },
  textInputStyle:{
    // width: '80%',
    borderColor: COLORS.Black2,
    fontSize: normalize(12),
    height: hp(5.15),
paddingHorizontal: wp(3.73),
borderRadius: wp(2.49),
marginVertical: hp(0.57),
  },
  mainContainer:{
    // width: wp('42%'),
    height: hp(7.66),
    borderColor: COLORS.Black2,
  },
  titleStyle: {
    fontSize: normalize(14) 
},







  forgotTxt: {
    color: COLORS.Black,
    fontSize: normalize(12),
    // alignSelf:'flex-end',
    // marginTop:20,
    // marginBottom:50
  },
  btnTxtStyle: {
    color: COLORS.White,
    fontSize: normalize(16),
    fontWeight: '600',
  },
  fpHavePassword: {color: COLORS.Gray2, fontSize: normalize(14)},
  fpHavePasswordContainer: {alignSelf: 'center', marginVertical: hp(2.29)},
});
export default AuthStyles;

// 1 con=20 pallet
// 1 pallet = 36 plates   (580 watt se 635 watt per plate)

// krachi

// container rate 27 rupees
//  pellet rate 28 rupees
// other couting is 29 rupee

// lahore

// 28, 28.50, 29
