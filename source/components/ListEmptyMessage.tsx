import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface ListEmptyMessageProps {
  imageSource: any;  // You can also define a more specific type based on your Image source.
  message:string
}

const ListEmptyMessage: React.FC<ListEmptyMessageProps> = ({ imageSource,message }) => {
  return (
    <View style={styles.container}>
      <Image 
        source={imageSource} 
        style={styles.image} 
        resizeMode='contain' 
      />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.7,
  },
  image: {
    width: 150,
    height: 100,
  },
  text: {
    marginTop:10,
    fontSize: 17,
    fontWeight: '600',
    // color: 'red', // You can replace this with your COLORS.Red constant if needed
  },
});

export default ListEmptyMessage;
