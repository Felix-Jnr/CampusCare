import { Stack } from "expo-router";

//main layout that wraps all the screens in the app.
export default function RootLayout() {
    return (
        <Stack>
            <Stack.Screen name="(tabs)" options={{title: "Reports", headerShown: false}} />
            <Stack.Screen name="createReport" options= {{presentation: "modal", title: "New Report"}} />
        </Stack>
        );

}