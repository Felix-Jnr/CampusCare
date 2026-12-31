import { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator } from "react-native";
import { Link } from "expo-router";
import { useAuth, authErrorMessage } from "../../context/AuthContext";

export default function LoginScreen(){
    const { signIn } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [formError, setFormError] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    async function handleLogin(){
        if (!email.trim() || !password){
            setFormError("Please enter your email and password.");
            return;
        }

        setSubmitting(true);
        setFormError(null);

        try {
            await signIn(email.trim(), password);
        } catch (err){
            setFormError(authErrorMessage(err.code));
        } finally {
            setSubmitting(false);
        }
    }


return (
    <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
        <Text style={styles.title}>Campus <Text style={{ color: "#1d4ed8" }}>Care</Text></Text>
        <Text style={styles.subtitle}>Sign in to your account</Text>

    <View style={styles.card}>
        {formError && <Text style={styles.errorText}>{formError}</Text>}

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
            placeholder="Enter your password"
            secureTextEntry
            autoCapitalize="none"
            autoComplete="password"
        />

        <Pressable
            style={[styles.button, submitting && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={submitting}
        >
            {submitting ? (
                <ActivityIndicator color="#fff" />
            ) : (
                <Text style={styles.buttonText}>Sign In</Text>
            )}
        </Pressable>
    </View>

        <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <Link href="/(auth)/signup" style={styles.link}>
                Sign Up
            </Link>
        </View>
    </KeyboardAvoidingView>
);

}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: "center",
        padding: 24,
        backgroundColor: "#f3f4f6"
    },
    title:{
        fontSize: 28,
        fontWeight: "700",
        marginBottom: 4,
        color: "#111827",
        textAlign: "center",
        letterSpacing: -0.5,
    },
    subtitle:{
        fontSize: 16,
        color: "#666",
        marginBottom: 24,
        textAlign: "center"
    },

    label:{
        fontSize: 14,
        fontWeight: "600",
        marginBottom: 6,
        color: "#333"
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
        fontSize: 16,
        fontWeight: "600"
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
        marginTop: 20,
    },
    footerText:{
        color: "#555"
    },
    link:{
        color: "#1d4ed8",
        fontWeight: "600"
    },
    card:{
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: "#e5e7eb",
    },

});

