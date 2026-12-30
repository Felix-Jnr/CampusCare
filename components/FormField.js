import { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

export default function FormField({
    label,
    value,
    onChange,
    onBlur,
    error,
    style,
    ...inputProps

}) {
    const [focused, setFocused] = useState(false);
    const showError = Boolean(error);

    return (
        <View style={styles.field}>
            <Text style={styles.label}>{label}</Text>
            <TextInput value={value} onChangeText={onChange} onFocus={() => setFocused(true)}
            onBlur={() => {
                setFocused(false);
                onBlur?.();
            }}
            accessibilityLabel={label}
            style={[
                styles.input,
                focused && styles.inputFocused,
                showError && styles.inputError,
            ]}
            {...inputProps}
            />
            <Text style={styles.error}>{showError ? error: " "} </Text>

        </View>
    );
}

const styles = StyleSheet.create({
    field: {
        marginBottom: 12,
    },
    label:{
        fontSize: 14,
        fontWeight: "600",
        color: "#111827",
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 16,
        backgroundColor: "#FFFFFF",
    },
    inputFocused: {
        borderColor: "#0F7C82",
    },
    inputError: {
        borderColor: "#B23A3A",
    },
    error: {
        color: "#B23A3A",
        fontSize: 13,
        marginTop: 4,
    },
});