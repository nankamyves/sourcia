import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../../core/theme/colors';
import { AuthHeader } from '../components/AuthHeader';

interface ForbiddenScreenProps {
  reason?: string;
  onRetryGoogle: () => void;
  onSwitchAccount: () => void;
  onNavigateToAdminLogin: () => void;
  onContactSupport: () => void;
}

export function ForbiddenScreen({
  reason,
  onRetryGoogle,
  onSwitchAccount,
  onNavigateToAdminLogin,
  onContactSupport,
}: ForbiddenScreenProps) {
  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.scrollContent} bounces={false}>
      <AuthHeader
        badgeText="ENVIRONNEMENT ACADÉMIQUE CERTIFIÉ"
        title="Bienvenue sur sourcIA"
        subtitle="L'intelligence artificielle dédiée à vos cours et archives vérifiées."
        iconName="document-text"
        inlineTitle
      />

      <View style={styles.sheet}>
        <View style={styles.handle} />

        <View style={styles.errorCard}>
          <Ionicons name="alert-circle" size={26} color={colors.errorIcon} />
          <View style={styles.errorContent}>
            <View style={styles.errorHeaderRow}>
              <Text style={styles.errorTitle}>Connexion impossible</Text>
              <Text style={styles.errorBadge}>Erreur 403</Text>
            </View>
            <Text style={styles.errorBody}>
              {reason ?? 'Compte non autorisé ou suspendu par le registre central.'}
            </Text>
            <Text style={styles.errorHint}>
              Vérifiez que vous utilisez bien votre adresse institutionnelle académique (
              <Text style={styles.domainText}>@universite.fr</Text>).
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.googleSoftButton} onPress={onRetryGoogle}>
          <Ionicons name="logo-google" size={18} color="#DB4437" />
          <Text style={styles.googleSoftText}>Réessayer avec Google</Text>
        </TouchableOpacity>

        <Text style={styles.helperText}>
          Utilisez le compte fourni par votre école ou votre université.
        </Text>

        <TouchableOpacity style={styles.switchButton} onPress={onSwitchAccount}>
          <Ionicons name="person-circle-outline" size={18} color={colors.textSecondary} />
          <Text style={styles.switchText}>Changer de compte</Text>
        </TouchableOpacity>

        <View style={styles.infoCard}>
          <View style={styles.infoIconCircle}>
            <Ionicons name="shield-checkmark-outline" size={18} color={colors.primary} />
          </View>
          <View style={styles.infoTextBlock}>
            <Text style={styles.infoTitle}>Accès restreint au cursus</Text>
            <Text style={styles.infoSubtitle}>Citations conformes et zéro hallucination</Text>
          </View>
          <Ionicons name="lock-closed-outline" size={16} color={colors.textMuted} />
        </View>

        <TouchableOpacity onPress={onNavigateToAdminLogin} style={styles.adminLink}>
          <Text style={styles.adminLinkText}>Accès administrateur ›</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onContactSupport} style={styles.supportRow}>
          <Ionicons name="headset-outline" size={14} color={colors.textSecondary} />
          <Text style={styles.supportText}>Besoin d'aide ? Contacter le support établissement</Text>
        </TouchableOpacity>

        <View style={styles.campusRow}>
          <Ionicons name="school-outline" size={14} color={colors.textMuted} />
          <Text style={styles.campusText}>CAMPUS NUMÉRIQUE 2024</Text>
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
  errorCard: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: colors.errorBg,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  errorContent: { flex: 1 },
  errorHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  errorTitle: { fontSize: 15, fontWeight: '700', color: colors.errorTitle },
  errorBadge: { fontSize: 11, fontWeight: '600', color: colors.errorText },
  errorBody: { fontSize: 13, color: colors.errorText, lineHeight: 18, marginBottom: 6 },
  errorHint: { fontSize: 12, color: colors.textPrimary, lineHeight: 17 },
  domainText: { color: colors.primary, fontWeight: '600' },
  googleSoftButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: colors.surfaceSoft,
    borderRadius: 999,
    height: 50,
    marginBottom: 10,
  },
  googleSoftText: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
  helperText: { fontSize: 12, color: colors.textSecondary, textAlign: 'center', marginBottom: 14 },
  switchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.surfaceMuted,
    borderRadius: 999,
    height: 48,
    marginBottom: 18,
  },
  switchText: { fontSize: 14, fontWeight: '600', color: colors.textSecondary },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surfaceSoft,
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
  },
  infoIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTextBlock: { flex: 1 },
  infoTitle: { fontSize: 13, fontWeight: '700', color: colors.textPrimary },
  infoSubtitle: { fontSize: 11, color: colors.textSecondary },
  adminLink: { alignSelf: 'center', marginBottom: 12 },
  adminLinkText: { color: colors.primary, fontSize: 13, fontWeight: '700' },
  supportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 24,
  },
  supportText: { fontSize: 12, color: colors.textSecondary },
  campusRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  campusText: { fontSize: 11, letterSpacing: 1, color: colors.textMuted, fontWeight: '600' },
});