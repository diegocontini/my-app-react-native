import { Stack } from "expo-router"
import { Text, View } from "react-native"

export default function HomeScreen() {
    return (<>
        <Stack.Screen options={{ title: 'Home!' }} />
        <View>
            <Text>
                its a simple test
            </Text>
        </View>
    </>)
}