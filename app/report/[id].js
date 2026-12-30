import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useLocalSearchParams, Stack } from "expo-router";
import { Image } from "expo-image";
import { reports } from "../../data/reports";

export default function ReportDetailScreen(){
    const { id } = useLocalSearchParams();
    const report = reports.find((item) => item.id === id);

    if (!report){
        return (
            <View style={styles.center}>
                <Text style={styles.notFound}>Report not found.</Text>
            </View>
        );
    }

    return (
        <>
        <Stack.Screen options={{ title: "Report Details"}} />
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Image source={{ uri: report.photo }} style={styles.image} contentFit="cover" />

            <Text style={styles.title}>{report.title}</Text>
            <Text style={styles.subtitle}>
                {report.category} - {report.priority} Priority - {report.status}
            </Text>

            <Text style={styles.sectionTitle}>Location</Text>
            <Text style={styles.body}>{report.location}</Text>

            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.body}>{report.description}</Text>

            <Text style={styles.sectionTitle}>Status History</Text>
            {report.statusHistory.map((entry, index) => (
                <View key={index} style={styles.historyRow}>
                    <Text style={styles.historyStatus}>{entry.status}</Text>
                    <Text style={styles.historyDate}>
                        {new Date(entry.timestamp).toLocaleDateString()}
                    </Text>
                </View>
            ))}
        </ScrollView>
        
        </>
    );
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: "#F3F4F6"
    },
    content:{
        padding: 16,
        paddingBottom: 32,
        paddingTop: 125,
    },
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    notFound:{
        fontSize: 16,
        color: "#6B7280"
    },
    image: {
        width: "100%",
        height: 220,
        borderRadius: 12,
        backgroundColor: "#E5E7EB",
        marginBottom: 16
    },
    title:{
        fontSize: 22,
        fontWeight: "700",
        color: "#111827",
    },
    subtitle:{
        fontSize: 14,
        color: "#6B7280",
        marginTop: 4,
        marginBottom: 16,
    },
    sectionTitle:{
        fontSize: 15,
        fontWeight: "600",
        color: "#111827",
        marginTop: 16,
        marginBottom: 4,
    },
    body:{
        fontSize: 15,
        color: "#374151",
        lineHeight: 22
    },
    historyRow:{
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: "#FFFFFF",
        padding: 12,
        borderRadius: 8,
        marginTop: 8,
        borderWidth: 1,
        borderColor: "#E5E7EB",
    },
    historyStatus: {
        fontSize: 14,
        fontWeight: "600",
        color: "#111827",
    },
    historyDate:{
        fontSize: 13,
        color: "#6B7280"
    },
});