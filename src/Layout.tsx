import { Providers } from './Providers'
import { StatusBar, useColorScheme, View } from 'react-native'
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context'
import { Navigator } from './Navigator'

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Providers>
        <AppLayout />
      </Providers>
    </SafeAreaProvider>
  )
}

function AppLayout() {
  const isDarkMode = useColorScheme() === 'dark'
  const { top, right, bottom, left } = useSafeAreaInsets()

  return (
    <View
      style={{
        flex: 1,
        paddingTop: top,
        paddingRight: right,
        paddingBottom: bottom,
        paddingLeft: left,
      }}
    >
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <Navigator />
    </View>
  )
}
