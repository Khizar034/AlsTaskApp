import React, {useRef} from 'react';
import {View} from 'react-native';
import SignatureScreen, {SignatureViewRef} from 'react-native-signature-canvas';

const imgWidth = 300;
const imgHeight = 200;
const style = `.m-signature-pad {box-shadow: none; border: none; } 
              .m-signature-pad--body {border: none;}
              .m-signature-pad--footer {display: none; margin: 0px;}
              body,html {
              width: ${imgWidth}px; height: ${imgHeight}px;}`;

interface Props {
  text: string;
  onOK: (signature: string) => void;
  onClear:()=>void;
}

const Sign: React.FC<Props> = ({text, onOK,onClear}) => {
  const ref = useRef<SignatureViewRef>(null);

  const handleSignature = (signature: string) => {
    // console.log( ref.current.readSignature());
    console.log("on ok ");
    
    onOK(signature);
  };
 
  const handleEmpty = () => {
    console.log('Empty');
  };

  const handleClear = () => {
    console.log('clear success!');
    onClear()
  };

  const handleEnd = () => {
    ref.current?.readSignature();
  };

  //   return (
  //     <SignatureScreen
  //       ref={ref}
  //       onEnd={handleEnd}
  //       onOK={handleSignature}
  //       onEmpty={handleEmpty}
  //       onClear={handleClear}
  //       autoClear={true}
  //       descriptionText={text}
  //     />
  //   );
  return (
    <View style={{width: imgWidth, height: imgHeight}}>
      <SignatureScreen
      ref={ref}
      onEnd={handleEnd}
      webStyle={style}
      bgWidth={imgWidth}
      bgHeight={imgHeight}

        bgSrc={text}
      onOK={handleSignature}
      // onEmpty={handleEmpty}
      onClear={handleClear}
      // autoClear={true}
      descriptionText={text}
    />
    </View>
  );
};

export default Sign;



{/* <View style={{width: imgWidth, height: imgHeight}}>
      <SignatureScreen
        ref={ref}
        // bgSrc="https://via.placeholder.com/300x200/ff726b"
        bgWidth={imgWidth}
        onEnd={()}
        bgHeight={imgHeight}
        webStyle={style}
        // onOK={handleSignature}
        onEmpty={handleEmpty}
      />
    </View> */}