import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient'; // ou react-native-linear-gradient
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../../core/theme/colors';

interface AuthHeaderProps {
  badgeText: string;
  title: string;
  subtitle: string;
  showEduPill?: boolean;
  iconName: keyof typeof Ionicons.glyphMap;
  inlineTitle?: boolean;
}

export function AuthHeader({
  badgeText,
  title,
  subtitle,
  showEduPill = false,
  iconName,
  inlineTitle = false,
}: AuthHeaderProps) {
  return (
    <LinearGradient
      colors={[colors.gradientStart, colors.gradientEnd]}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 0.8, y: 1 }}
      style={styles.header}
    >
      <View style={styles.badge}>
        <Ionicons name="shield-checkmark" size={14} color="#FFFFFF" />
        <Text style={styles.badgeText}>{badgeText}</Text>
      </View>

      {inlineTitle ? (
        <View style={styles.inlineRow}>
          <View style={styles.iconBox}>
            <Ionicons name={iconName} size={26} color="#FFFFFF" />
          </View>
          <Text style={styles.brandInline}>sourcIA</Text>
        </View>
      ) : (
        <View style={styles.centeredBlock}>
          <View style={styles.iconBox}>
            <Ionicons name={iconName} size={28} color="#FFFFFF" />
          </View>
          <View style={styles.brandRow}>
            <Text style={styles.brand}>sourcIA</Text>
            {showEduPill ? (
              <View style={styles.eduPill}>
                <Text style={styles.eduPillText}>EDU</Text>
              </View>
            ) : null}
          </View>
        </View>
      )}

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 52,
    paddingBottom: 46,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.badgeOverlay,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 18,
  },
  badgeText: {
    color: colors.textOnPrimary,
    fontSize: 12,
    fontWeight: '600',
  },
  centeredBlock: {
    alignItems: 'center',
    marginBottom: 6,
  },
  inlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.badgeOverlay,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brand: {
    color: colors.textOnPrimary,
    fontSize: 24,
    fontWeight: '800',
  },
  brandInline: {
    color: colors.textOnPrimary,
    fontSize: 26,
    fontWeight: '800',
  },
  eduPill: {
    backgroundColor: colors.textOnPrimary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  eduPillText: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: '800',
  },
  title: {
    color: colors.textOnPrimary,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
    maxWidth: 280,
  },
});