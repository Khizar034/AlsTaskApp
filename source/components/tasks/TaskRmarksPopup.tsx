import React, { useEffect, useState } from 'react';
import {
  Image,
  Keyboard,
  Modal,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle
} from 'react-native';
import Images from '../../assets/images';
import COLORS from '../../utils/colors';
import Button from '../Button';
import Divider from '../divider';
import TextField from '../TextField';

interface TaskRemarksPopupProps {
  modalType?: string;
  modalVisible: boolean;
  modalStyle?: StyleProp<ViewStyle>;
  text: string;
  onSave: (value: string) => void;
  handleClose: () => void;
  taskId?: string;
}

export const TaskRemarksPopup: React.FC<TaskRemarksPopupProps> = ({
  modalVisible,
  modalType,
  handleClose,
  modalStyle,
  text,
  taskId,
  onSave,
  
}) => {
  const [modalHeight, setModalHeight] = useState<'50%' | '68%'>('50%');
  const [value, setValue] = useState('');

  useEffect(() => {
    setValue('');
  }, [taskId]);
  // Function to handle Save button click
  const saveClickHandler = () => {
    onSave(value);
    handleClose()
  }

  // Function to handle Clear button click
  const clearClickHandler = () => setValue('');

  return (
    <Modal
      visible={modalVisible}
      transparent={true}
      animationType={modalType == 'bottomSheet' ? 'fade' : 'slide'}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={Keyboard.dismiss} // Dismiss keyboard when tapping outside
        style={styles.centeredView}>
        <View
          style={[
            modalType == 'bottomSheet'
              ? {...styles.sheetView, height: modalHeight}
              : styles.sidePopup,
            modalStyle,
          ]}>
          <View style={{position: 'relative', flex: 1}}>
            <View
              style={[
                styles.rowSpaceBetweenCenter,
                {paddingHorizontal: 10, marginBottom: 10},
              ]}>
              <Text style={styles.title}>Add Remarks</Text>
              <TouchableOpacity onPress={handleClose}>
                <Image
                  source={Images.CrossOutlined}
                  style={styles.filterImage}
                />
              </TouchableOpacity>
            </View>
            <Divider color={COLORS.Gray3} />

            <View style={styles.inputContainer}>
              <TextField
                placeholder="Add Remarks.."
                title="Remarks"
                rowContainerStyle={{
                  backgroundColor: 'transparent',
                  borderWidth: 1,
                  borderColor: COLORS.Gray3,
                  height: 120,
                  alignItems: 'flex-start',
                }}
                mainContainer={{height: 140}}
                textInputStyle={[
                  {height: 120},
                  {textAlignVertical: 'top', marginVertical: 10},
                ]}
                multiline
                numberOfLines={5}
                onFocus={() => setModalHeight('68%')}
                onBlur={() => setModalHeight('50%')}
                value={value}
                onChangeText={setValue}
              />
            </View>

            <View style={styles.buttonContainer}>
              <View style={styles.rowSpaceBetweenCenter}>
                <TouchableOpacity onPress={clearClickHandler}>
                  <Text style={[styles.title, {color: COLORS.Black}]}>
                    Clear
                  </Text>
                </TouchableOpacity>
                <Button
                  title="Save"
                  onPress={saveClickHandler}
                  textStyle={{fontWeight: '500'}}
                  btnStyle={{
                    paddingHorizontal: modalType == 'bottomSheet' ? 50 : 20,
                  }}
                />
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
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
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Dim background
  },
  sheetView: {
    backgroundColor: COLORS.White,
    borderRadius: 20,
    padding: 5,
    width: '100%',
    height: '50%',
    paddingVertical: 15,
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
  filterImage: {
    height: 45,
    width: 45,
  },
  inputContainer: {
    width: '100%',
    height: '100%',
    alignSelf: 'center',
    alignItems: 'center',
    marginTop: 20,
    paddingHorizontal: 10,
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: 30,
    position: 'absolute',
    bottom: 20,
  },
});

export default TaskRemarksPopup;
