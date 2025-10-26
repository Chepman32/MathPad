import React from 'react';
import {StyleSheet, View, Text, SafeAreaView, ScrollView, Switch} from 'react-native';
import {useTheme} from '@/theme/ThemeContext';
import {usePreferencesStore} from '@/store';
import {Card} from '@/components/base/Card';
import {AnimatedButton} from '@/components/base/AnimatedButton';

export const SettingsScreen: React.FC = () => {
  const {colors, spacing, typography, mode, toggleTheme} = useTheme();
  const preferences = usePreferencesStore();

  const SettingRow = ({
    title,
    description,
    value,
    onToggle,
  }: {
    title: string;
    description?: string;
    value: boolean;
    onToggle: (value: boolean) => void;
  }) => (
    <View style={[styles.settingRow, {borderBottomColor: colors.border}]}>
      <View style={styles.settingText}>
        <Text style={[styles.settingTitle, {color: colors.text}]}>{title}</Text>
        {description && (
          <Text style={[styles.settingDescription, {color: colors.textSecondary}]}>
            {description}
          </Text>
        )}
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{false: colors.borderLight, true: colors.primary}}
        thumbColor={value ? colors.background : colors.surface}
      />
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: colors.background}]}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={[styles.title, {color: colors.text}, typography.title1]}>Settings</Text>
        </View>

        <Card style={[styles.section, {marginHorizontal: spacing.md}]}>
          <Text style={[styles.sectionTitle, {color: colors.text}, typography.headline]}>
            Appearance
          </Text>
          <SettingRow
            title="Dark Mode"
            description="Use dark theme"
            value={mode === 'dark'}
            onToggle={toggleTheme}
          />
        </Card>

        <Card style={[styles.section, {marginHorizontal: spacing.md}]}>
          <Text style={[styles.sectionTitle, {color: colors.text}, typography.headline]}>
            Recognition
          </Text>
          <SettingRow
            title="Auto Solve"
            description="Automatically solve recognized expressions"
            value={preferences.autoSolve}
            onToggle={value => preferences.updatePreference('autoSolve', value)}
          />
          <SettingRow
            title="Show Steps"
            description="Display step-by-step solutions"
            value={preferences.showSteps}
            onToggle={value => preferences.updatePreference('showSteps', value)}
          />
          <SettingRow
            title="Grid"
            description="Show grid on canvas"
            value={preferences.gridEnabled}
            onToggle={value => preferences.updatePreference('gridEnabled', value)}
          />
        </Card>

        <Card style={[styles.section, {marginHorizontal: spacing.md}]}>
          <Text style={[styles.sectionTitle, {color: colors.text}, typography.headline]}>
            Feedback
          </Text>
          <SettingRow
            title="Haptic Feedback"
            description="Vibrate on interactions"
            value={preferences.hapticEnabled}
            onToggle={value => preferences.updatePreference('hapticEnabled', value)}
          />
          <SettingRow
            title="Sound Effects"
            description="Play sounds for actions"
            value={preferences.soundEnabled}
            onToggle={value => preferences.updatePreference('soundEnabled', value)}
          />
        </Card>

        <Card style={[styles.section, {marginHorizontal: spacing.md}]}>
          <Text style={[styles.sectionTitle, {color: colors.text}, typography.headline]}>
            Notifications
          </Text>
          <SettingRow
            title="Notifications"
            description="Enable push notifications"
            value={preferences.notificationsEnabled}
            onToggle={value => preferences.updatePreference('notificationsEnabled', value)}
          />
        </Card>

        <View style={[styles.section, {marginHorizontal: spacing.md}]}>
          <AnimatedButton
            title="Upgrade to Pro"
            onPress={() => {
              // Navigate to paywall
            }}
            fullWidth
            variant={preferences.proUnlocked ? 'secondary' : 'primary'}
          />
          {preferences.proUnlocked && (
            <Text
              style={[styles.proText, {color: colors.success, textAlign: 'center', marginTop: 8}]}>
              ✓ Pro Unlocked
            </Text>
          )}
        </View>

        <View style={[styles.section, {marginHorizontal: spacing.md}]}>
          <AnimatedButton
            title="Reset All Settings"
            onPress={preferences.resetPreferences}
            fullWidth
            variant="outline"
          />
        </View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, {color: colors.textTertiary}]}>
            MathPad v1.0.0
          </Text>
          <Text style={[styles.footerText, {color: colors.textTertiary}]}>
            Made with ❤️ for offline math
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  section: {
    marginVertical: 8,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 12,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  settingText: {
    flex: 1,
    marginRight: 12,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 13,
  },
  proText: {
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    padding: 32,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    marginVertical: 4,
  },
});
