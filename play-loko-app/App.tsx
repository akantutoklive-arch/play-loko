
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  StatusBar
} from 'react-native';

const movies = [
  {
    title: 'The Last Kingdom',
    genre: 'Action • Drama',
    image: 'https://image.tmdb.org/t/p/w500/8eJf0hxgI9K1k6LkV4n5F5q0k7x.jpg'
  },
  {
    title: 'Interstellar',
    genre: 'Sci-Fi • Adventure',
    image: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg'
  },
  {
    title: 'Inception',
    genre: 'Action • Thriller',
    image: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg'
  }
];

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.logo}>PLAY <Text style={styles.red}>LOKO</Text></Text>
        <Text style={styles.premium}>PREMIUM ENTERTAINMENT</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <ImageBackground
          source={{ uri: movies[0].image }}
          style={styles.hero}
          imageStyle={{ borderRadius: 18 }}
        >
          <View style={styles.overlay}>
            <Text style={styles.featured}>FEATURED MOVIE</Text>
            <Text style={styles.heroTitle}>THE LAST KINGDOM</Text>
            <Text style={styles.description}>
              Discover unforgettable stories and cinematic adventures.
            </Text>

            <TouchableOpacity style={styles.watchButton}>
              <Text style={styles.watchText}>▶  EXPLORE NOW</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>

        <Text style={styles.section}>Trending Now</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {movies.map((movie, index) => (
            <View style={styles.movie} key={index}>
              <ImageBackground
                source={{ uri: movie.image }}
                style={styles.poster}
                imageStyle={{ borderRadius: 12 }}
              />
              <Text style={styles.movieTitle}>{movie.title}</Text>
              <Text style={styles.genre}>{movie.genre}</Text>
            </View>
          ))}
        </ScrollView>

        <Text style={styles.section}>Discover Movies</Text>
        <Text style={styles.footer}>
          Your entertainment. Your world.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080808',
    paddingTop: 45
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 20
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '900'
  },
  red: {
    color: '#E50914'
  },
  premium: {
    color: '#888888',
    fontSize: 9,
    letterSpacing: 3,
    marginTop: 4
  },
  hero: {
    height: 340,
    marginHorizontal: 15,
    justifyContent: 'flex-end'
  },
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.72)',
    padding: 20,
    borderRadius: 18
  },
  featured: {
    color: '#E50914',
    fontWeight: 'bold',
    fontSize: 11
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '900',
    marginVertical: 8
  },
  description: {
    color: '#DDDDDD',
    fontSize: 13,
    marginBottom: 15
  },
  watchButton: {
    backgroundColor: '#E50914',
    padding: 13,
    borderRadius: 7,
    alignSelf: 'flex-start'
  },
  watchText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },
  section: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    margin: 18
  },
  movie: {
    width: 145,
    marginLeft: 15
  },
  poster: {
    height: 205,
    backgroundColor: '#222222'
  },
  movieTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginTop: 8
  },
  genre: {
    color: '#999999',
    fontSize: 11,
    marginTop: 4
  },
  footer: {
    color: '#888888',
    textAlign: 'center',
    margin: 35
  }
});
