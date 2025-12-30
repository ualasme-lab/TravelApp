import { View, Text, Button } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { place, rating } = route.params;

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Welcome to {place}</Text>
      <Text>Rating: {rating} Stars</Text>
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

