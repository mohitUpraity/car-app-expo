import {MotiView} from 'moti';
import {View, Text, Pressable, Image} from 'react-native';
import React from 'react';
import {createStyles} from './carbrand.styles';
import assets from '../../assets';
import {ICarProps} from './ICar.props';
import {renderMarginTop} from '../../utils/ui-utils';

const CarBrandComponent = ({
  text,
  isHorizontal = false,
  isSelected = 1,
  item,
  image,
  onPress,
}: ICarProps) => {
  const {tesla} = assets;
  const styles = createStyles(isHorizontal, isSelected === item);
  return (
    <MotiView
      from={{opacity: 0, scale: 0.5}}
      animate={{opacity: 1, scale: 1}}
      transition={{type: 'spring', delay: (item || 0) * 100}}
      style={{alignItems: 'center'}}>
      <Pressable onPress={onPress} style={[styles.brandContainer]}>
        <View style={styles.brand}>
          <Image
            resizeMode="contain"
            source={image || tesla}
            style={styles.brandImage}
          />
        </View>
        {renderMarginTop(4)}
        <Text style={styles.brandText}>{text}</Text>
      </Pressable>
    </MotiView>
  );
};

export default CarBrandComponent;
