import { Stack } from "expo-router";
import { View, ActivityIndicator } from "react-native";
import { AuthProvider, useAuth } from "../context/AuthContext";

function Navigation(){
    const { user, initializing } = useAuth();

    if (initializing){
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center"}}>
                <ActivityIndicator size="large" color="#1d4ed8" />
            </View>
        );
    }

    return (
        <Stack>
            <Stack.Protected guard={!!user}>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="report/[id]" options={{ title: "Report Details" }} />
            </Stack.Protected>

            <Stack.Protected guard={!user}>
                <Stack.Screen name="(auth)/login" options={{ headerShown: false }} />
                <Stack.Screen name="(auth)/signup" options={{ headerShown: false }} />
            </Stack.Protected>
        </Stack>
    );
}

//main layout that wraps all the screens in the app.
export default function RootLayout() {
    return (
        <AuthProvider>
            <Navigation />
        </AuthProvider>
        );

}