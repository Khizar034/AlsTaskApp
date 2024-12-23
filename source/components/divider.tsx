import { View, Text,ViewStyle, DimensionValue } from 'react-native'
import React from 'react'
import COLORS from '../utils/colors'

interface DividerProps{
    width?:DimensionValue | undefined,
     height?:DimensionValue | undefined,
      color?:string,
       selfCenter?:boolean,
        // style?:ViewStyle
}
const Divider:React.FC<DividerProps>  = ({ width, height, color, selfCenter,  }) => {
    return (
        <View style={[{height:height?height:1, width:width?width:"100%", backgroundColor: color ? color : COLORS.Gray, },selfCenter&&{alignSelf:'center'}]} />
    )
}

export default Divider