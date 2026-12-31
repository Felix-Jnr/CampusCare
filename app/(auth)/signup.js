import { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, ActivityIndicator } from "react-native";
import { Link } from "expo-router";
import { useAuth, authErrorMessage } from "../../context/AuthContext";


export default function SignUpScreen(){
    const { signUp } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [formError, setFormError] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    async function handleSignUp(){
        if (!name.trim()){
            setFormError("Please enter your full name.");
            return;
        }
        if (!/\S+@\S+\.\S+/.test(email.trim())){
            setFormError("Enter a valid email address.");
            return;
        }
        if (password.length < 6){
            setFormError("Password must be at least 6 characters.")
            return;
        }

        setSubmitting(true);
        setFormError(null);

        try {
            await signUp(email.trim(), password, name.trim(), "reporter");
        } catch (err) {
            setFormError(authErrorMessage(err.code));
        } finally {
            setSubmitting(false)
        }

    }
    
    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: "#f3f4f6"}}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <ScrollView contentContainerStyle={styles.container}>
                <Text style={styles.title}>Create <Text style={{ color: "#1d4ed8" }}>Account</Text></Text>
                <Text style={styles.subtitle}>Join Campus Care - Create a Reporter account</Text>


            <View style={styles.card}>
                {formError && <Text style={styles.errorText}>{formError}</Text>}

                <Text style={styles.label}>Full Name</Text>
                <TextInput
                    style={styles.input}
                    value={name}
                    onChangeText={setName}
                    placeholder="Jerome Ohenebeng"
                />

                <Text style={styles.label}>Email</Text>
                <TextInput
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    placeholder="you@northampton.ac.uk"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                />

                <Text style={styles.label}>Password</Text>
                <TextInput
                    style={styles.input}
                    value={password}
                    onChangeText={setPassword}
                    placeholder="At least 6 characters"
                    secureTextEntry
                    autoCapitalize="none"
                    autoComplete="new-password"
                />


                <Pressable
                    style={[styles.button, submitting && styles.buttonDisabled]}
                    onPress={handleSignUp}
                    disabled={submitting}
                >
                    {submitting ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.buttonText}>Create Account</Text>
                    )}
                </Pressable>
            
            </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Already have an account? </Text>
                    <Link href="/(auth)/login" style={styles.link}>
                        Sign In
                    </Link>
                </View>

            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container:{
        flexGrow: 1,
        justifyContent: "center",
        padding: 24,
    },
    title:{
        fontSize: 28,
        fontWeight: "700",
        marginBottom: 4,
        color: "#111827",
        textAlign: "center",
        letterSpacing: -0.5,

    },
    subtitle: {
        fontSize: 16,
        color: "#666",
        marginBottom: 24,
        textAlign: "center",
    },
    label:{
        fontSize: 14,
        fontWeight:"600",
        marginBottom: 6,
        color: "#333",
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 10,
        padding: 12,
        fontSize: 16,
        marginBottom: 16,
        backgroundColor: "#f9fafb"
    },
    
    button:{
        backgroundColor: "#1d4ed8",
        padding: 14,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 8,

    },
    buttonDisabled:{
        opacity: 0.6
    },
    buttonText:{
        color: "#fff",
        fontSize: 16, fontWeight: "600"
    },
    errorText:{
        color: "#dc2626",
        backgroundColor: "#fee2e2",
        padding: 10,
        borderRadius: 8,
        marginBottom: 16,
    },
    footer: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 20
    },
    footerText:{
        color: "#555",
    },
    link: {
        color: "#1d4ed8",
        fontWeight: "600",
    },
    card:{
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: "#e5e7eb",
    }


});