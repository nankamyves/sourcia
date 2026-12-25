import React from 'react';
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
import { useAdminLoginViewModel } from '../viewmodels/useAdminLoginViewModel';
import { UserSession } from '../../domain/entities/UserSession';

interface AdminLoginScreenProps {
  onSuccess: (session: UserSession) => void;
  onForbidden: (reason?: string) => void;
  onBack: () => void;
  onForgotPassword: () => void;
}

export function AdminLoginScreen({
  onSuccess,
  onForbidden,
  onBack,
  onForgotPassword,
}: AdminLoginScreenProps) {
  const vm = useAdminLoginViewModel({ onSuccess, onForbidden });

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.scrollContent} bounces={false}>
      <AuthHeader
        badgeText="ESPACE ADMINISTRATION"
        title="Bienvenue sur sourcIA"
        subtitle="Accès auditable au corpus documentaire et aux archives institutionnelles."
        iconName="book-outline"
      />

      <View style={styles.sheet}>
        <View style={styles.handle} />

        <View style={styles.labelRow}>
          <Text style={styles.label}>Adresse e-mail</Text>
          <Text style={styles.labelHint}>Académique</Text>
        </View>
        <View style={styles.inputWrapper}>
          <Ionicons name="at" size={18} color={colors.textSecondary} />
          <TextInput
            style={styles.input}
            value={vm.email}
            onChangeText={vm.setEmail}
            placeholder="admin@etablissement.fr"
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
            value={vm.password}
            onChangeText={vm.setPassword}
            placeholder="••••••••••••"
            placeholderTextColor={colors.textMuted}
            secureTextEntry={!vm.isPasswordVisible}
          />
          <TouchableOpacity onPress={vm.togglePasswordVisibility}>
            <Ionicons
              name={vm.isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
              size={18}
              color={colors.textSecondary}
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={onForgotPassword} style={styles.forgotLink}>
          <Text style={styles.forgotText}>Mot de passe oublié ?</Text>
        </TouchableOpacity>

        {vm.errorMessage ? <Text style={styles.errorText}>{vm.errorMessage}</Text> : null}

        <TouchableOpacity
          style={[styles.primaryButton, vm.isLoading && styles.disabled]}
          onPress={vm.handleSubmit}
          disabled={vm.isLoading}
        >
          {vm.isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <View style={styles.btnContent}>
              <Text style={styles.primaryButtonText}>Se connecter</Text>
              <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
            </View>
          )}
        </TouchableOpacity>

        <View style={styles.mfaBanner}>
          <Ionicons name="shield" size={18} color={colors.primary} />
          <Text style={styles.mfaText}>
            Authentification multifacteur activée pour le domaine universitaire.
          </Text>
        </View>

        <TouchableOpacity onPress={onBack} style={styles.backLink}>
          <Ionicons name="arrow-back" size={16} color={colors.textPrimary} />
          <Text style={styles.backText}>Retour à la connexion étudiant</Text>
        </TouchableOpacity>

        <View style={styles.restrictedRow}>
          <Ionicons name="lock-closed-outline" size={13} color={colors.textMuted} />
          <Text style={styles.restrictedText}>Accès réservé aux gestionnaires pédagogiques</Text>
        </View>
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
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  label: { fontSize: 13, fontWeight: '600', color: colors.textPrimary, marginBottom: 6 },
  labelHint: { fontSize: 12, color: colors.textMuted },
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
  mfaBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surfaceSoft,
    borderRadius: 12,
    padding: 14,
    marginBottom: 22,
  },
  mfaText: { flex: 1, fontSize: 12, color: colors.textPrimary, lineHeight: 17 },
  backLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 18,
  },
  backText: { fontSize: 13, fontWeight: '600', color: colors.textPrimary },
  restrictedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  restrictedText: { fontSize: 11, color: colors.textMuted },
});