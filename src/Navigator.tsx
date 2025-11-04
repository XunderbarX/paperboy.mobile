import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { Home } from './Home/Page'
import { NavigationContainer } from '@react-navigation/native'

const Stack = createNativeStackNavigator()

export function Navigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Home" component={Home} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
