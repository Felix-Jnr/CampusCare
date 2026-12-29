import { View, Text, Pressable, StyleSheet } from "react-native";
import { Image } from "expo-image";

function getStatusColor(status) {
    if (status === "Submitted") return "#F59E0B";
    if (status === "Under Review") return "#3B82F6";
    if (status === "Assigned") return "#8B5CF6";
    if (status === "In Progress") return "#10B981";
    if (status === "Resolved") return "#6B7280";
    if (status === "Verified") return "#059669";
    if (status === "Reopened") return "#EF4444";
    return "black"; // Default color for any unknown status
}

export default function ReportsCard({ report, onPress }) {
    return (
        <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
            <Image source={{ uri: report.photo }} style={styles.thumbnail} contentFit="cover" />

            <View style={styles.info}>
                <Text style={styles.title} numberOfLines={1}>
                    {report.title}
                </Text>

                <Text style={styles.location} numberOfLines={1}>
                    {report.location}
                </Text>

                <View style={styles.row}>
                    <Text style={styles.category}>{report.category}</Text>

                    <View style={[styles.badge, { backgroundColor: getStatusColor(report.status) }]}>
                        <Text style={styles.statusText}>{report.status}</Text>
                    </View>
                </View>
            </View>
        </Pressable>

    );

}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: "#E5E7EB"
    },
    cardPressed: {
        opacity: 0.75,
    },

    thumbnail: {
        width: 80,
        height: 80,
        borderRadius: 8,
        marginRight: 12,
        backgroundColor: "#E5E7EB",
    },
    info: {
        flex: 1,
        justifyContent: "space-between",
    },
    title: {
        fontSize: 16,
        fontWeight: "600",
        color: "#111827",
    },
    location: {
        fontSize: 14,
        color: "#6B7280",
        marginTop: 2,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 8,
    },

    category: {
        fontSize: 14,
        color: "#374151",
        fontWeight: "500",
    },
    badge: {
        paddingVertical: 3,
        paddingHorizontal: 8,
        borderRadius: 12,
    },
    statusText: {
        fontSize: 12,
        color: "#FFFFFF",
        fontWeight: "600",

    },
});