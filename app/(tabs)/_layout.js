import { Tabs } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: "#e91e63",
                tabBarInactiveTintColor: "gray",
            }}>
                <Tabs.Screen
                    name="index"
                    options={{
                        title: "Reports",
                        tabBarIcon: ({color}) => (
                            <Ionicons name="list" size={24} color={color} />
                        ),
                    }}
                    />
                <Tabs.Screen
                name ="map"
                options={{
                    title: "Map",
                    tabBarIcon: ({color}) => (
                        <Ionicons name="map" size={24} color={color} />
                    ),
                }}
                />

                <Tabs.Screen
                name="profile"
                options={{
                    title: "Profile",
                    tabBarIcon: ({color}) => (
                        <Ionicons name="person" size={24} color={color} />
                    ),
                }}
                />
        </Tabs>
    );
}

