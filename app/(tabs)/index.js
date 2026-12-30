import { useState } from "react";
import {View, FlatList, Text, StyleSheet, TextInput, ScrollView, Pressable} from "react-native";
import { reports } from "../../data/reports";
import ReportsCard from "../../components/ReportsCard";
import { useRouter } from "expo-router";

const STATUSES = ["All", "Submitted", "Under Review", "Assigned", "In Progress", "Resolved", "Verified", "Reopened"];

export default function ReportsScreen() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("All");

    const filteredReports = reports.filter((item) => {
        const matchesStatus = selectedStatus === "All" || item.status === selectedStatus;
        const q = searchQuery.trim().toLowerCase();
        const matchesQuery = 
        item.title.toLowerCase().includes(q) || item.location.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
        return matchesStatus && matchesQuery;
    });
    

    return (
        <View style={styles.container}>
            <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>Maintenance Reports</Text>

            <Pressable style={styles.addButton} onPress={() => router.push("/createReport")}>
                <Text style={styles.addButtonText}>+ New Report</Text>
            </Pressable>
            </View>

            <TextInput
                style={styles.searchInput}
                placeholder="Search by title, location, or category"
                value={searchQuery}
                onChangeText={setSearchQuery}
                clearButtonMode="while-editing"
            />

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filterBar}
                style={styles.filterScrollView}
            >
                {STATUSES.map((status) => {
                    const isSelected = selectedStatus === status;
                    return (
                        <Pressable
                            key={status}
                            onPress={() => setSelectedStatus(status)}
                            style={[
                                styles.filterButton,
                                isSelected && styles.filterButtonSelected,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.filterButtonText,
                                    isSelected && styles.filterButtonTextSelected,]}>{status}
                            </Text>
                        </Pressable>
                    );
                })}
                </ScrollView>


            <FlatList
                data={filteredReports}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (<ReportsCard report={item} onPress={() => router.push(`/report/${item.id}`)}
                />
            )}
            ListEmptyComponent={
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>No reports found.</Text>
                    <Text style={styles.emptyText}>Try adjusting your search or filter criteria.</Text>
                </View>
            }
            
            contentContainerStyle={styles.list}
            
            />
        </View>
    );
}
                
const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F3F4F6",
    },
    title: {
        fontSize: 24,
        fontWeight: "600",
        paddingHorizontal: 16,
        paddingTop: 16,
        textAlign: "center"
    },
    list: {
        padding: 16,
    },
    searchInput: {
        backgroundColor: "#FFFFFF",
        marginHorizontal: 16,
        marginTop: 12,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "D1D5DB",
        fontSize: 15,
    },
    filterScrollView: {
        flexGrow: 0,
        marginTop: 12,
    },
    filterBar: {
        paddingHorizontal: 16,
        gap: 8,
    },
    filterButton: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 999,
        backgroundColor: "#E5E7EB",
    },
    filterButtonSelected: {
        backgroundColor: "#111827",
    },
    filterButtonText: {
        fontSize: 14,
        color: "#374151",
        fontWeight: "500",
    },
    filterButtonTextSelected: {
        color: "#FFFFFF",
    },
    emptyContainer: {
        alignItems: "center",
        marginTop: 48,
    },
    emptyText: {
        fontSize: 14,
        color: "#6B7280",
        marginTop: 4,
    },
    headerRow:{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 16,
        marginTop: 12,
        marginBottom: 14,   
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: "700",
        color: "#111827",
    },

    addButton:{
        backgroundColor: "#111827",
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 20,
        marginTop: 2,
        
    },
    addButtonText: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "600",
    },

});

