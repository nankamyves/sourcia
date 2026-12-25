import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../../core/theme/colors';
import { AuthHeader } from '../components/AuthHeader';
import { useLoginViewModel } from '../viewmodels/useLoginViewModel';
import { UserSession } from '../../domain/entities/UserSession';

interface LoginScreenProps {
  onSuccess: (session: UserSession) => void;
  onForbidden: (reason?: string) => void;
  onForgotPassword: () => void;
  onRequestGoogleToken: () => Promise<string>;
}

export function LoginScreen({
  onSuccess,
  onForbidden,
  onForgotPassword,
  onRequestGoogleToken,
}: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const { isLoading, errorMessage, handleGoogleSignIn } = useLoginViewModel({
    onSuccess,
    onForbidden,
  });

  const onPressGoogle = async () => {
    const idToken = await onRequestGoogleToken();
    await handleGoogleSignIn(idToken);
  };

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.scrollContent} bounces={false}>
      <AuthHeader
        badgeText="Sources institutionnelles certifiées"
        title="Bienvenue sur sourcIA"
        subtitle="L'intelligence artificielle dédiée à vos cours et archives universitaires."
        iconName="document-text"
        showEduPill
      />

      <View style={styles.sheet}>
        <View style={styles.handle} />

        <Text style={styles.label}>Adresse e-mail</Text>
        <View style={styles.inputWrapper}>
          <Ionicons name="mail-outline" size={18} color={colors.textSecondary} />
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="etudiant@etablissement.fr"
            placeholderTextColor={colors.textMuted}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <Text style={styles.label}>Mot de passe</Text>
        <View style={styles.inputWrapper}>
          <Ionicons name="lock-closed-outline" size={18} color={colors.textSecondary} />
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••••••"
            placeholderTextColor={colors.textMuted}
            secureTextEntry={!isPasswordVisible}
          />
          <TouchableOpacity onPress={() => setIsPasswordVisible((v) => !v)}>
            <Ionicons
              name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
              size={18}
              color={colors.textSecondary}
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={onForgotPassword} style={styles.forgotLink}>
          <Text style={styles.forgotText}>Mot de passe oublié ?</Text>
        </TouchableOpacity>

        {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

        <TouchableOpacity
          style={[styles.primaryButton, isLoading && styles.disabled]}
          disabled={isLoading}
          onPress={onPressGoogle}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <View style={styles.btnContent}>
              <Text style={styles.primaryButtonText}>Se connecter</Text>
              <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
            </View>
          )}
        </TouchableOpacity>

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>ou continuer avec</Text>
        </View>

        <TouchableOpacity
          style={styles.googleButton}
          onPress={onPressGoogle}
          disabled={isLoading}
        >
          <Ionicons name="logo-google" size={18} color="#DB4437" />
          <Text style={styles.googleButtonText}>Continuer avec Google</Text>
        </TouchableOpacity>

        <Text style={styles.helperText}>
          Utilisez le compte fourni par votre école ou université.
        </Text>

        <View style={styles.footerLinks}>
          <Text style={styles.footerLinkText}>Conditions d'utilisation</Text>
          <Text style={styles.footerDot}>•</Text>
          <Text style={styles.footerLinkText}>Assistance</Text>
        </View>
        <Text style={styles.footerNote}>Plateforme certifiée souveraine & conforme ENESR</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  scrollContent: { flexGrow: 1 },
  sheet: {
    flex: 1,
    backgroundColor: colors.background,
    marginTop: -28,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 14,
    paddingBottom: 28,
  },
  handle: {
    width: 44,
    height: 4,
    borderRadius: 99,
    backgroundColor: colors.handleBar,
    alignSelf: 'center',
    marginBottom: 20,
  },
  label: { fontSize: 13, fontWeight: '600', color: colors.textPrimary, marginBottom: 6 },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceSoft,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
    gap: 10,
    marginBottom: 16,
  },
  input: { flex: 1, fontSize: 14, color: colors.textPrimary },
  forgotLink: { alignSelf: 'flex-end', marginBottom: 20 },
  forgotText: { color: colors.primary, fontSize: 13, fontWeight: '600' },
  errorText: { color: colors.errorText, fontSize: 13, marginBottom: 12, textAlign: 'center' },
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  btnContent: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  primaryButtonText: { color: colors.textOnPrimary, fontSize: 15, fontWeight: '600' },
  disabled: { opacity: 0.7 },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 18,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: colors.borderSoft },
  dividerText: { fontSize: 12, color: colors.textMuted },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    height: 48,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.borderGoogle,
    backgroundColor: colors.background,
    marginBottom: 12,
  },
  googleButtonText: { fontSize: 14, fontWeight: '600', color: colors.textPrimary },
  helperText: { fontSize: 12, color: colors.textSecondary, textAlign: 'center', marginBottom: 22 },
  footerLinks: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  footerLinkText: { fontSize: 11, color: colors.textSecondary },
  footerDot: { fontSize: 11, color: colors.textMuted },
  footerNote: { fontSize: 10, color: colors.textMuted, textAlign: 'center', marginTop: 8 },
});