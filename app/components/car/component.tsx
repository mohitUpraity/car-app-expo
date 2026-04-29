import React from 'react';
import {Image, Pressable, Text, View} from 'react-native';
import { Fontisto } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { MaterialIcons } from '@expo/vector-icons';
import { FontAwesome } from '@expo/vector-icons';
import assets from '../../assets';
import {colors} from '../../theme/colors';
import {scale} from '../../theme/scale';
import {renderMarginBottom} from '../../utils/ui-utils';
import {createStyles} from './car.styles';
import {ICarComponentProps} from './ICar.props';
import FavouriteComponent from '../favourite/component';
import {MotiView} from 'moti';

const CarComponent = ({
  bottomActions,
  onPress,
  name = 'Ferrari',
  price = '200',
  rating = '5.0',
  location = 'Washington DC',
  image,
  seats = '4',
}: ICarComponentProps) => {
  const styles = createStyles();
  const {ferrari} = assets;

  return (
    <MotiView
      from={{opacity: 0, scale: 0.9, translateY: 20}}
      animate={{opacity: 1, scale: 1, translateY: 0}}
      transition={{type: 'timing', duration: 500}}
      style={styles.container}>
      <Pressable
        onPress={onPress}
        onPressIn={() => {}} // Could add haptic or internal scale
        style={({pressed}) => [
          {
            transform: [{scale: pressed ? 0.98 : 1}],
          },
          {flex: 1},
        ]}>
        <FavouriteComponent favStyles={{}} />
        <View style={styles.carBackground}>
          <Image
            source={image || ferrari}
            resizeMode="contain"
            style={styles.carImage}
          />
        </View>
        <View style={styles.textContainer}>
          {renderMarginBottom(4)}
          <Text style={styles.title}>{name}</Text>
          {renderMarginBottom(4)}
          <View style={styles.flex}>
            <Text style={styles.title}>{rating}</Text>
            <FontAwesome name="star" size={scale(14)} color={colors.star} />
          </View>
          {renderMarginBottom(4)}
          <View style={[styles.flex]}>
            <MaterialIcons
              name="location-pin"
              size={scale(16)}
              color={colors.gray}
            />
            <Text style={styles.text}>{location}</Text>
          </View>
          {renderMarginBottom(6)}
          {bottomActions ? (
            bottomActions
          ) : (
            <View style={[styles.flex, styles.priceContainer]}>
              <View style={[styles.flex]}>
                <MaterialCommunityIcons
                  name="sofa-single-outline"
                  size={scale(16)}
                  color={colors.gray}
                />
                <Text style={[styles.text, styles.textBold]}>{seats} Seats</Text>
              </View>
              <View style={[styles.flex]}>
                <Pressable style={styles.dollarContainer}>
                  <Fontisto name="dollar" size={scale(8)} color={colors.gray} />
                </Pressable>
                <Text style={[styles.text, styles.textBold, styles.price]}>
                  ${price}/Day
                </Text>
              </View>
            </View>
          )}
        </View>
      </Pressable>
    </MotiView>
  );
};

export default CarComponent;
