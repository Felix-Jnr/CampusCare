import { useState } from "react";
import { View, Text, ScrollView, Pressable, KeyboardAvoidingView, Platform, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import FormField from "../components/FormField";

const CATEGORIES = [
    "Lighting", "Heating", "Classroom Equipment", "Cleaning", "Plumbing", "Building Damage",

];

function validate(values){
    return{
        title: values.title.trim().length >= 5
            ? null
            : "Title must be at least 5 characters.",
        location: values.location.trim()
            ? null
            : "Location is required",
        description: values.description.trim().length >= 10
            ? null
            : "Description must be at least 10 characters",
    };
}

export default function CreateReportScreen(){
    const router = useRouter();

    const [values, setValues] = useState({
        title: "",
        location: "",
        category: "Lighting",
        description: "",
    });
    const [touched, setTouched] = useState({});
    const [submitting, setSubmitting] = useState(false);

    const errors = validate(values);
    const isValid = Object.values(errors).every((e) => e === null);

    function handleSave(status){
        if (status === "Submitted"){
            setTouched({ title: true, location: true, description: true});
            if (!isValid) return;
        } else if (!values.title.trim()) {
            setTouched({ ...touched, title: true });
            return;
        }

        setSubmitting(true);
        console.log(`Report saved as ${status}:`, { ...values, status});
        Alert.alert(
            status === "Draft" ? "Draft Saved" : "Report Submitted",
            status === "Draft"
                ? "You can finish and submit this report later."
                : "Your maintenance report has been submitted."

        );
        setSubmitting(false);
        router.dismiss();
    }

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
            >
                <FormField
                    label="Title"
                    value={values.title}
                    onChange={(t) => setValues({ ...values, title: t })}
                    onBlur={() => setTouched({ ...touched, title: true })}
                    error={touched.title ? errors.title : null}
                    placeholder="e.g. Flickering light in Lecture Hall"
                />

                <FormField
                    label="Location"
                    value={values.location}
                    onChange={(t) => setValues({ ...values, location: t })}
                    onBlur={() => setTouched({ ...touched, location: true })}
                    error={touched.location ? errors.location : null}
                    placeholder="e.g. Learning Hub, 2nd Floor"
                />

                <Text style={styles.label}>Category</Text>
                <View style={styles.optionRow}>
                    {CATEGORIES.map((cat) =>{
                        const selected = values.category === cat;
                        return(
                            <Pressable
                            key={cat}
                            style={[styles.optionButton, selected && styles.optionSelected]}
                            onPress={() => setValues({ ...values, category: cat })}
                            >
                                <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                                    {cat}
                                </Text>
                            </Pressable>
                        );

                    })}
                </View>

                <FormField
                    label="Description"
                    value={values.description}
                    onChange={(t) => setValues({ ...values, description: t })}
                    onBlur={() => setTouched({ ...touched, description: true })}
                    error={touched.description ? errors.description : null}
                    placeholder="Describe the issue in detail..."
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                    maxLength={280}
                    style={{ minHeight: 96 }}
                />

                <View style={styles.buttonRow}>
                    <Pressable
                        style={styles.draftButton}
                        disabled={submitting}
                        onPress={() => handleSave("Draft")}
                    >
                        <Text style={styles.draftText}>Save Draft</Text>
                    </Pressable>

                    <Pressable
                        style={[styles.submitButton, (!isValid || submitting) && styles.submitDisabled]}
                        disabled={!isValid || submitting}
                        onPress={() => handleSave("Submitted")}
                    >
                        <Text style={styles.submitText}>
                            {submitting ? "Submitting..." : "Submit Report"}
                        </Text>
                    </Pressable>
                        
                </View>

            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create ({
    container: {
        flex: 1,
        backgroundColor: "#F3F4F6"
    },
    content:{
        padding: 16,
        paddingBottom: 40,
        paddingTop: 75,
    },
    label:{
        fontSize: 14,
        fontWeight: "600",
        color: "#111827",
        marginBottom: 8,
        marginTop: 4,
    },
    optionRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
        marginBottom: 16,
    },
    optionButton:{
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: "#E5E7EB",
    },
    optionSelected: {
        backgroundColor: "#111827",
    },
    optionText:{
        fontSize: 13,
        fontWeight: "500",
        color: "#374151",
    },
    optionTextSelected: {
        color: "#FFFFFF",
    },
    buttonRow:{
        flexDirection: "row",
        gap: 10,
        marginTop: 8,
    },
    draftButton: {
        flex: 1,
        borderWidth: 1,
        borderColor: "#111827",
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: "center",
        backgroundColor: "#FFFFFF",
    },
    draftText:{
        color: "#111827",
        fontSize: 15,
        fontWeight: "600",
    },
    submitButton:{
        flex: 1,
        backgroundColor: "#111827",
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: "center",
    },
    submitDisabled:{
        backgroundColor: "#9CA3AF",
    },
    submitText:{
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "600",
    },



});