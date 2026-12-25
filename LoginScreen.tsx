import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import { login } from "../services/authService";

type Props = { onLoginSuccess: () => void };

export default function LoginScreen({ onLoginSuccess }: Props) {
  const [phoneE164, setPhoneE164] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit() {
    setError(null);
    if (!phoneE164.trim() || !password) {
      setError("Veuillez saisir votre numéro au format E.164 et votre mot de passe.");
      return;
    }
    setLoading(true);
    try {
      await login(phoneE164.trim(), password);
      onLoginSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de connexion");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your-Rise</Text>
      <Text style={styles.subtitle}>Connexion à votre compte</Text>
      <TextInput
        style={styles.input}
        placeholder="+257XXXXXXXX"
        keyboardType="phone-pad"
        autoCapitalize="none"
        value={phoneE164}
        onChangeText={setPhoneE164}
      />
      <TextInput
        style={styles.input}
        placeholder="Mot de passe"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <TouchableOpacity style={[styles.button, loading && styles.buttonDisabled]} onPress={handleSubmit} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Se connecter</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, backgroundColor: "#fff" },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 4 },
  subtitle: { fontSize: 15, color: "#555", marginBottom: 24 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 14, fontSize: 16 },
  button: { backgroundColor: "#111827", padding: 14, borderRadius: 8, alignItems: "center" },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  error: { color: "#b91c1c", marginBottom: 12 },
});
