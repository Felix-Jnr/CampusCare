import { View, Text, StyleSheet, Pressable } from "react-native";
import { useAuth } from "../../context/AuthContext";

const ROLE_LABELS = {
    reporter: "Reporter",
    coordinator: "Facilities Coordinator",
    technician: "Maintenance Technician",
    inspector: "Facilities Inspector",
    administrator: "Administrator",
};

export default function ProfileScreen() {
    const { user, profile, signOut } = useAuth();
    const roleLabel = ROLE_LABELS[profile?.role] || "Reporter";
    const displayName = profile?.name || user?.displayName || "Campus Care User";
    const initials = displayName
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <View style={styles.container}>
            <View style={{ flex: 1 }}>
                <View style={styles.card}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{initials}</Text>
                    </View>

                    <Text style={styles.name}>{displayName}</Text>
                    <Text style={styles.email}>{user?.email}</Text>

                    <View style={styles.roleBadge}>
                        <Text style={styles.roleBadgeText}>{roleLabel}</Text>
                    </View>
                </View>
            </View>

            <Pressable style={styles.signOutButton} onPress={signOut}>
                <Text style={styles.signOutText}>Sign Out</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f3f4f6",
        padding: 24,
    },
    card:{
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: "#e5e7eb",
        alignItems: "center",
    },
    name:{
        fontSize: 22,
        fontWeight: "700",
        color: "#111827",
    },
    email:{
        fontSize: 15,
        color: "#6b7280",
        marginTop: 4,
    },
    roleBadge:{
        marginTop: 14,
        backgroundColor: "#dbeafe",
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 20,
    },
    roleBadgeText:{
        color: "#1d4ed8",
        fontWeight: "600",
        fontSize: 13,
    },
    signOutButton:{
        marginTop: 20,
        backgroundColor: "#dc2626",
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: "center",
    },
    signOutText:{
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    avatar:{
        width: 68,
        height: 68,
        borderRadius: 34,
        backgroundColor: "#1d4ed8",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 12,
    },
    avatarText:{
        color: "#fff",
        fontSize: 24,
        fontWeight: "700",
    },
    signOutButton:{
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#fca5a5",
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: "center",
    },
    signOutText:{
        color: "#dc2626",
        fontSize: 16,
        fontWeight: "600",
    }
});
