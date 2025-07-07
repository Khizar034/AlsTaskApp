import {
  Image,
  ImageRequireSource,
  NativeSyntheticEvent,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TextInputFocusEventData,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {
  useContext,
  useState,
  forwardRef,
  useImperativeHandle,
  useRef,
  ReactNode,
} from 'react';
import COLORS from '../utils/colors';
import { wp,normalize, hp } from '../utils/responsiveUtils';

interface TextFieldProps {
  mainContainer?: object;
  title?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  onChange?: (event: any) => void;
  keyboardType?:
    | 'default'
    | 'email-address'
    | 'numeric'
    | 'phone-pad'
    | 'ascii-capable'
    | 'numbers-and-punctuation'
    | 'url'
    | 'number-pad'
    | 'decimal-pad'
    | 'twitter'
    | 'web-search';
  editable?: boolean;
  secureTextEntry?: boolean;
  rightIcon?: ImageRequireSource;
  rightIconFill?: string;
  rightIconPress?: () => void;
  textInputStyle?: object;
  placeholder?: string;
  rowContainerStyle?: object;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  multiline?: boolean;
  LeftIcon?: React.ReactNode;
  returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send';
  onSubmitEditing?: () => void;
  rightIconStyleProps?: object;
  rightIconImageStyle?: object;
  titleStyle?: object;
  numberOfLines?: number;
  required?: boolean;
  maxLength?: number;
  onFocus?:
    | ((e: NativeSyntheticEvent<TextInputFocusEventData>) => void)
    | undefined;
  onBlur?:
    | ((e: NativeSyntheticEvent<TextInputFocusEventData>) => void)
    | undefined;
}

const TextField = forwardRef(
  (
    {
      mainContainer,
      title,
      value,
      onChangeText,
      onChange,
      keyboardType,
      editable,
      secureTextEntry,
      rightIcon,
      rightIconPress,
      textInputStyle,
      placeholder,
      rowContainerStyle,
      autoCapitalize,
      multiline,
      LeftIcon,
      returnKeyType,
      onSubmitEditing,
      titleStyle,
      numberOfLines,
      required,
      maxLength,
      onFocus,
      onBlur,
    }: TextFieldProps,
    ref: React.Ref<any>,
  ) => {
    const [focus, setFocus] = useState(false);
    const inputRef = useRef<TextInput | null>(null);

    useImperativeHandle(ref, () => ({
      focus: () => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      },
    }));

    return (
      <View style={[styles.mainContainer, mainContainer]}>
        {title ? (
          <Text style={[styles.titleStyle, titleStyle, {color: COLORS.Black}]}>
            {title}{' '}
            {required ? <Text style={styles.compulsarySymbol}>*</Text> : ''}
          </Text>
        ) : null}
        <View style={[styles.rowContainer, rowContainerStyle]}>
          {LeftIcon ? LeftIcon : null}
          <TextInput
            ref={inputRef}
            style={[styles.textInputStyle, textInputStyle]}
            value={value}
            onChangeText={onChangeText}
            onChange={onChange}
            keyboardType={keyboardType}
            editable={editable}
            secureTextEntry={secureTextEntry}
            onFocus={onFocus ? onFocus : () => setFocus(true)}
            onBlur={onBlur ? onBlur : () => setFocus(false)}
            placeholder={placeholder}
            placeholderTextColor={'#98A1A9'}
            autoCapitalize={autoCapitalize}
            multiline={multiline ?? false}
            numberOfLines={numberOfLines ?? 1}
            returnKeyType={returnKeyType}
            onSubmitEditing={onSubmitEditing}
            maxLength={maxLength}         
          />
          {!!rightIcon && (
            <TouchableOpacity onPress={rightIconPress}>
              <Image
                source={rightIcon}
                width={wp(4.98)}
                height={wp(4.98)}
                style={{height: hp(2.4), width: wp(5.47)}}
                resizeMode='contain'
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  },
);

export default TextField;

const styles = StyleSheet.create({
  mainContainer: {
    width: '100%',
    // height: 60,
    height: hp(6.86),
    backgroundColor: 'transparent',
  },
  titleStyle: {
    marginBottom: hp(0.57),
    fontSize: normalize(14),
  },
  rowContainer: {
    backgroundColor: 'white',
    width: '100%',
    // height: 50,
    height: hp(5.72),
    borderRadius: wp(1.99),
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.Gray3,
  },
  textInputStyle: {
    width: '90%',
    height: hp(5.15),
    backgroundColor: 'transparent',
    paddingHorizontal: wp(3.73),
    color: COLORS.Black,
    borderRadius: wp(2.49),
    marginVertical: hp(0.57),
  },
  rightIconStyle: {
    height: hp(3.43),
    width: wp(7.46),
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickerStyle: {
    height: '100%',
    minWidth: wp(7.41),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  pickerIcon: {
    height: wp(2.99),
    width: wp(2.99),
    tintColor: COLORS.White,
    marginLeft: 0,
    opacity: 0.8,
  },
  passContainer: {
    width: '100%',
    height: hp(5.72),
    backgroundColor: COLORS.Black,
    position: 'absolute',
    // top: 55,
    top: hp(6.29),
    elevation: 50,
    borderRadius: wp(1.0),
    shadowColor: COLORS.White,
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.4,
    shadowRadius: wp(1.72),
    zIndex: 99,
    paddingTop: hp(1.14),
    paddingHorizontal: wp(4.98),
  },
  validaionContainer: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
  inActiveState: {
    // width: 50,
    width: wp(12.44),
    backgroundColor: COLORS.White,
    // height: 1.5,
    height: hp(0.17),

  },
  activePinkState: {
    // width: 50,
    width: wp(12.44),
    backgroundColor: COLORS.Red3,
    // height: 1.5,
    height: hp(0.17),
  },
  activeYellowState: {
    // width: 50,
    width: wp(12.44),
    backgroundColor: COLORS.Golden2,
    // height: 1.5,
    height: hp(0.17),

  },
  activeGreenState: {
    // width: 50,
    width: wp(12.44),
    backgroundColor: COLORS.Green,
    // height: 1.5,
    height: hp(0.17),

  },
  validContainer: {
    flexDirection: 'row',
    width: '80%',
    justifyContent: 'space-between',
  },
  validTextContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(0.57),
  },
  compulsarySymbol: {
    color: COLORS.Red,
    fontSize: normalize(14),
  },
});

// kru baat is se k shikayat ku lagai?
