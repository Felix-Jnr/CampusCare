import { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, ActivityIndicator } from "react-native";
import { useAuth, authErrorMessage } from "../../context/AuthContext";

const STAFF_ROLES = [
    { key: "coordinator", label: "Coordinator" },
    { key: "technician", label: "Technician" },
    { key: "inspector", label: "Inspector" },
    { key: "administrator", label: "Administrator" },
];

export default function AdminScreen(){
    const { createStaffAccount } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("coordinator");
    const [formError, setFormError] = useState(null);
    const [successMsg, setSuccessMsg] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    async function handleCreateStaff(){
        setSuccessMsg(null);

        if (!name.trim()){
            setFormError("Please enter the staff member's full name.");
            return;
        }
        if (!/\S+@\S+\.\S+/.test(email.trim())){
            setFormError("Enter a valid email address.");
            return;
        }
        if (password.length < 6){
            setFormError("Password must be at least 6 characters.");
            return;
        }
        
        setSubmitting(true);
        setFormError(null);

        try {
            await createStaffAccount(email.trim(), password, name.trim(), role);
            setSuccessMsg(`Created ${role} account for ${name.trim()}.`);
            setName("");
            setEmail("");
            setPassword("");
            setRole("coordinator");
        } catch (err){
            console.log("Create staff error:", err.code, err.message);
            setFormError(authErrorMessage(err.code));
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: "#f3f4f6"}}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={90}
        >
            <ScrollView
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <Text style={styles.heading}>Create Staff Account</Text>
                <Text style={styles.subheading}>
                    Provision Facilities and Admin accounts
                </Text>

                <View style={styles.card}>
                    {formError && <Text style={styles.errorText}>{formError}</Text>}
                    {successMsg && <Text style={styles.successText}>{successMsg}</Text>}

                    <Text style={styles.label}>Full Name</Text>
                    <TextInput
                        style={styles.input}
                        value={name}
                        onChangeText={setName}
                        placeholder="John Doe"
                    />

                    <Text style={styles.label}>Email</Text>
                    <TextInput
                        style={styles.input}
                        value={email}
                        onChangeText={setEmail}
                        placeholder="staff@northampton.ac.uk"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />

                    <Text style={styles.label}>Temporary Password</Text>
                    <TextInput
                        style={styles.input}
                        value={password}
                        onChangeText={setPassword}
                        placeholder="At least 6 characters"
                        secureTextEntry
                        autoCapitalize="none"
                    />

                    <Text style={styles.label}>Staff Role</Text>
                    <View style={styles.roleRow}>
                        {STAFF_ROLES.map((item) => (
                            <Pressable
                                key={item.key}
                                style={[
                                    styles.roleButton,
                                    role === item.key && styles.roleButtonActive,
                                ]}
                                onPress={() => setRole(item.key)}
                            >
                                <Text
                                    style={[
                                        styles.roleText,
                                        role === item.key && styles.roleTextActive,
                                    ]}
                                >
                                    {item.label}
                                </Text>
                            </Pressable>
                        ))}
            
                    </View>

                    <Pressable
                        style={[styles.button, submitting && styles.buttonDisabled]}
                        onPress={handleCreateStaff}
                        disabled={submitting}
                    >
                        {submitting ? (
                            <ActivityIndicator color="#fff" />
                        ) : (
                            <Text style={styles.buttonText}>Create Staff Account</Text>
                        )}
                    </Pressable>

                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container:{
        flexGrow: 1,
        padding: 24,
        paddingBottom: 32,

    },
    heading: {
        fontSize: 22,
        fontWeight: "700",
        color: "#111827",
        textAlign: "center",
        letterSpacing: -0.5,
    },
    subheading: {
        fontSize: 14,
        color: "#6b7280",
        marginTop: 4,
        marginBottom: 20,
        textAlign: "center",
        letterSpacing: -0.5,
    },
    card:{
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: "#e5e7eb",
    },
    label:{
        fontSize: 14,
        fontWeight: "600",
        marginBottom: 6,
        color: "#333",
    },
    input:{
        borderWidth: 1,
        borderColor: "#ccc",
        backgroundColor: "#f9fafb",
        borderRadius: 10,
        padding: 12,
        fontSize: 16,
        marginBottom: 16,
    },
    roleRow:{
        flexDirection: "row",
        flexWrap: "wrap",
        rowGap: 10,
        justifyContent: "space-between",
        marginBottom: 20,
    },
    roleButton:{
        width: "48%",
        paddingVertical: 11,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#d1d5db",
        backgroundColor: "#f9fafb",
        alignItems: "center",
    },
    roleButtonActive:{
        backgroundColor: "#1d4ed8",
        borderColor: "#1d4ed8",
    },
    roleText:{
        fontSize: 14,
        color: "#333",
        fontWeight: "500",
    },
    roleTextActive:{
        color: "#fff",
    },
    button:{
        backgroundColor: "#1d4ed8",
        padding: 14,
        borderRadius: 10,
        alignItems: "center",
    },
    buttonDisabled:{
        opacity: 0.6,
    },
    buttonText:{
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    errorText: {
        color: "#dc2626",
        backgroundColor: "#fee2e2",
        padding: 10,
        borderRadius: 8,
        marginBottom: 16,
    },
    successText:{
        color: "#15803d",
        backgroundColor: "#dcfce7",
        padding: 10,
        borderRadius: 8,
        marginBottom: 16,
    },

});