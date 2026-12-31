import { Tabs } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useAuth } from "../../context/AuthContext";


export default function TabLayout() {
    const { profile } = useAuth();
    const isAdmin = profile?.role === "administrator";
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

                <Tabs.Screen
                name="admin"
                options={{
                    title: "Admin",
                    href: isAdmin ? undefined : null,
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="shield-checkmark" size={size} color={color} />
                    ),
                }}
                />
        </Tabs>
    );
}

