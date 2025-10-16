import React, {useRef, useMemo} from 'react';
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
  onClear: () => void;
}

const Sign: React.FC<Props> = ({text, onOK, onClear}) => {
  const ref = useRef<SignatureViewRef>(null);

  const handleSignature = (signature: string) => {
    onOK(signature);
  };

  const handleClear = () => {
    onClear();
  };

  const handleEnd = () => {
    ref.current?.readSignature();
  };

  const signatureKey = useMemo(() => text + Date.now(), [text]);

  return (
    <View style={{width: imgWidth, height: imgHeight}}>
      <SignatureScreen
        key={signatureKey} // This ensures it re-renders every time
        ref={ref}
        onEnd={handleEnd}
        webStyle={style}
        bgWidth={imgWidth}
        bgHeight={imgHeight}
        bgSrc={text}
        onOK={handleSignature}
        onClear={handleClear}
        descriptionText={text}
      />
    </View>
  );
};

export default Sign;
