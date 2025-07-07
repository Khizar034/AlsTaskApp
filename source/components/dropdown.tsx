import React from 'react';
import {Image, Platform, StyleSheet, TextStyle, ViewStyle} from 'react-native';
import DropDownPicker, {ItemType} from 'react-native-dropdown-picker';
import Images from '../assets/images';

interface DropdownItem {
  label: string | undefined;
  value: string; // Specify the type of value here, you can adjust based on your needs
  type?: string;
}

type ALSDropdownProps = {
  items: DropdownItem[];
  placeholder?: string;
  defaultValue?: string;
  type?: string;
  onChangeItem: (item: DropdownItem) => void;
  open: boolean; // Add open state prop
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  zIndex: number;
  isLastIndex?: boolean;
  style?:ViewStyle;
  labelStyle?:TextStyle;
  placeholderStyle?:TextStyle;
  dropDownContainerStyle?:ViewStyle;
  listItemLabelStyle?:TextStyle;
};

const ALSDropdown: React.FC<ALSDropdownProps> = ({
  items,
  placeholder,
  defaultValue,
  onChangeItem,
  labelStyle,
  placeholderStyle,
  listItemLabelStyle,
  type,
  open,
  setOpen,
  zIndex,
  isLastIndex,
  style,
  dropDownContainerStyle
}) => {
  // const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState<string | null>(defaultValue || null);
  
  
  const onChangeHandler = (item: any) => {
    if (typeof item == 'object') {
      let newItem = item;
      if (type) {
        item.type = type;
      }
      onChangeItem(newItem);
      setValue(newItem.value);
    }
  };

  return (
    <DropDownPicker
      open={open}
      value={value}
      items={items}
      setOpen={setOpen}
      setValue={setValue}
      placeholder={placeholder}
      placeholderStyle={placeholderStyle}
      listItemLabelStyle={listItemLabelStyle}
      labelStyle={labelStyle}
      style={[styles.style,style, {zIndex: zIndex}]}
      onSelectItem={onChangeHandler}
      containerStyle={[styles.container,,Platform.OS == 'ios' ?  {...dropDownContainerStyle,zIndex: zIndex}:{}]}
      autoScroll={true}      
      listMode= 'SCROLLVIEW' 
      scrollViewProps={{
        decelerationRate: 'fast',
        nestedScrollEnabled: true,
        scrollEnabled: true,
        showsVerticalScrollIndicator: true,
      }}      
      dropDownContainerStyle={[        
        styles.dropDownContainerStyle,
        {marginBottom:-15},
      ]}
      TickIconComponent={({style}) => (
        <Image
          source={Images.TickRed}
          style={styles.tickIconStyle}
          resizeMode="contain"
        />
      )}    
    />
  );
};

const styles = StyleSheet.create({
  style: {
    width: '95%',
    borderColor: 'lightgray',
    marginTop: 5,
    // zIndex: 67889,
    alignSelf: 'center',
  },
  dropDownContainerStyle: {
    borderColor: 'lightgray',
    marginTop: 7,
    marginLeft: 8,
    width: '56%',
  },
  tickIconStyle: {
    width: 20,
    height: 20,
    color: 'red',
  },
  container: {
    height: 40,
  },
});

export default ALSDropdown;
