import React, {useEffect, useState} from 'react';
import {
  Alert,
  Image,
  Modal,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import Images from '../../assets/images';
import COLORS from '../../utils/colors';
import Button from '../Button';
import Divider from '../divider';
import Sign from '../sign';
import uploadImageToS3 from '../../utils/awsUtils';
import useAuthStore from '../../zustand/stores/authStore';

interface TaskSignaturePopupProps {
  modalType?: string;
  modalVisible: boolean;
  modalStyle?: StyleProp<ViewStyle>;
  text: string;
  onOK: (sign:string) => void;
  handleClose: () => void;
  taskId?: string;
}

export const TaskSignaturePopup: React.FC<TaskSignaturePopupProps> = ({
  modalVisible,
  modalType,
  handleClose,
  modalStyle,
  text,
  onOK,
  taskId
}) => {
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const [signature,setSignature]=useState(text);
  const {  user, } = useAuthStore();

const saveSignatureClickHandler=async ()=>{
console.log("save clicked ",signature);
const response=await uploadImageToS3(signature,user.email);
if(response.success){
  if(response.url){
    onOK(response.url);      
  }
  
}
  // onOK(signature);
  // handleClose()
}

useEffect(() => {
  setSignature('');
  // Optional: small delay to improve rendering stability on iOS
  const timeout = setTimeout(() => {
    setSignature(text);
  }, 100); // 100–200ms helps WebView load reliably

  return () => clearTimeout(timeout);
}, [taskId]);



const signatureHandler=(sign:string)=>{
  // console.log("sign is ",sign);
// setSignature(sign)
setSignature(sign);
}
const handleClearClick=()=>{
  setSignature('');
}

  return (
    <Modal
      visible={modalVisible}
      transparent={true}
      animationType={modalType == 'bottomSheet' ? 'fade' : 'slide'}>
      <View style={styles.centeredView}>
        <View
          style={[
            modalType == 'bottomSheet' ? styles.sheetView : styles.sidePopup,
            modalStyle,
          ]}>
          <View style={{position: 'relative', flex: 1}}>
            <View
              style={[
                styles.rowSpaceBetweenCenter,
                {paddingHorizontal: 10, marginBottom: 10},
              ]}>
              <Text style={styles.title}>Add Signature</Text>
              <TouchableOpacity onPress={handleClose}>
                <Image
                  source={Images.CrossOutlined}
                  style={styles.filterImage}
                />
              </TouchableOpacity>
            </View>
            {/* {signature ? (
          <Image
            resizeMode={"contain"}
            style={{ width: 35, height: 34 }}
            source={{ uri: signature }}
          />
        ) : */}
         <Divider color={COLORS.Gray3} />
         {/* } */}
            {/* <Divider color={COLORS.Gray3} /> */}
            <View
              style={{
                width: '100%',
                height: '100%',
                alignSelf: 'center',
                alignItems: 'center',
                marginTop: 20,
              }}>
              <Sign text={signature} onOK={signatureHandler} onClear={handleClearClick}/>
            </View>
            <View
              style={[
                {
                  width: '100%',
                  paddingHorizontal: 30,
                  position: 'absolute',
                  bottom: 20,
                },
              ]}>
              <View style={styles.rowSpaceBetweenCenter}>
                <TouchableOpacity onPress={handleClearClick}>
                  <Text style={[styles.title, {color: COLORS.Gray2}]}>
                    Clear
                  </Text>
                </TouchableOpacity>
                <Button
                  title="Save"
                  onPress={saveSignatureClickHandler}
                  textStyle={{fontWeight: '500'}}
                  btnStyle={{
                    paddingHorizontal: modalType == 'bottomSheet' ? 50 : 20,
                  }}
                />
              </View>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Optional: semi-transparent background for better focus
  },
  sheetView: {
    backgroundColor: COLORS.White,
    borderRadius: 20,
    padding: 5,
    width: '100%',
    height: '52%',
    paddingVertical: 15,
    // alignItems: 'fl',
  },
  sidePopup: {
    backgroundColor: COLORS.White,
    borderRadius: 20,
    padding: 5,
    width: '70%',
    height: '100%',
    paddingVertical: 15,
  },
  title: {
    fontSize: 18,
    color: COLORS.Black,
    fontWeight: '500',
  },
  rowSpaceBetweenCenter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowStartCenter: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  rowStart: {flexDirection: 'row', justifyContent: 'flex-start'},
  filterImage: {height: 45, width: 45},
  dropdownTitle: {
    fontSize: 14,
    color: COLORS.Black,
    marginLeft: 11,
    marginBottom: 3,
    marginTop: 15,
  },
});
