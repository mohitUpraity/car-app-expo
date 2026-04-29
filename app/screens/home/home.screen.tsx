import React from 'react';
import {FlatList, Text, View, ScrollView} from 'react-native';
import assets from '../../assets';
import CarComponent from '../../components/car/component';
import CarBrandComponent from '../../components/carBrand/component';
import HeaderComponent from '../../components/header/component';
import SearchComponent from '../../components/search/component';
import {createStyles} from './home.styles';
import {MotiView, AnimatePresence} from 'moti';

const MOCK_BRANDS = [
  {id: 1, name: 'Tesla', image: assets.tesla},
  {id: 2, name: 'Ferrari', image: assets.ferrari},
  {id: 3, name: 'BMW', image: assets.tesla}, // Using tesla as placeholder
  {id: 4, name: 'Audi', image: assets.tesla},
  {id: 5, name: 'Toyota', image: assets.tesla},
];

const MOCK_CARS = [
  {
    id: 1,
    name: 'Ferrari Roma',
    price: '250',
    rating: '4.9',
    location: 'Miami, FL',
    image: assets.ferrari,
    seats: '2',
  },
  {
    id: 2,
    name: 'Model S',
    price: '150',
    rating: '4.8',
    location: 'Palo Alto',
    image: assets.tesla,
    seats: '5',
  },
  {
    id: 3,
    name: 'Model 3',
    price: '120',
    rating: '4.7',
    location: 'San Francisco',
    image: assets.tesla,
    seats: '5',
  },
  {
    id: 4,
    name: 'Ferrari 488',
    price: '300',
    rating: '5.0',
    location: 'Las Vegas',
    image: assets.ferrari,
    seats: '2',
  },
];

const HomeScreen = () => {
  const styles = createStyles();

  return (
    <View style={styles.container}>
      <MotiView
        from={{translateY: -50, opacity: 0}}
        animate={{translateY: 0, opacity: 1}}
        transition={{type: 'timing', duration: 800}}>
        <HeaderComponent title="Qent" />
      </MotiView>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.main}>
        <MotiView
          from={{scale: 0.9, opacity: 0}}
          animate={{scale: 1, opacity: 1}}
          transition={{type: 'timing', duration: 1000, delay: 200}}
          style={styles.p18}>
          <SearchComponent />
        </MotiView>

        <View style={[styles.showCase, styles.p18]}>
          <Text style={styles.text}>Brands</Text>
          <FlatList
            showsHorizontalScrollIndicator={false}
            horizontal
            data={MOCK_BRANDS}
            keyExtractor={item => item.id.toString()}
            renderItem={({item, index}) => (
              <CarBrandComponent 
                text={item.name} 
                image={item.image} 
                item={index}
              />
            )}
            contentContainerStyle={{columnGap: 10}}
          />
        </View>

        <View style={[styles.showCaseCars, styles.p18]}>
          <View style={styles.viewContainer}>
            <Text style={styles.text}>Best Cars</Text>
            <Text style={styles.viewAll}>View All</Text>
          </View>

          <View style={{paddingBottom: 20}}>
            <FlatList
              data={MOCK_CARS}
              scrollEnabled={false}
              keyExtractor={item => item.id.toString()}
              numColumns={2}
              columnWrapperStyle={{justifyContent: 'space-between', marginTop: 15}}
              renderItem={({item}) => (
                <CarComponent
                  name={item.name}
                  price={item.price}
                  rating={item.rating}
                  location={item.location}
                  image={item.image}
                  seats={item.seats}
                />
              )}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;
