import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import {usePreferencesStore} from '@/store';

const options = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};

export class HapticService {
  /**
   * Light impact
   */
  static light() {
    const {hapticEnabled} = usePreferencesStore.getState();
    if (hapticEnabled) {
      ReactNativeHapticFeedback.trigger('impactLight', options);
    }
  }

  /**
   * Medium impact
   */
  static medium() {
    const {hapticEnabled} = usePreferencesStore.getState();
    if (hapticEnabled) {
      ReactNativeHapticFeedback.trigger('impactMedium', options);
    }
  }

  /**
   * Heavy impact
   */
  static heavy() {
    const {hapticEnabled} = usePreferencesStore.getState();
    if (hapticEnabled) {
      ReactNativeHapticFeedback.trigger('impactHeavy', options);
    }
  }

  /**
   * Selection changed
   */
  static selection() {
    const {hapticEnabled} = usePreferencesStore.getState();
    if (hapticEnabled) {
      ReactNativeHapticFeedback.trigger('selection', options);
    }
  }

  /**
   * Notification - Success
   */
  static notificationSuccess() {
    const {hapticEnabled} = usePreferencesStore.getState();
    if (hapticEnabled) {
      ReactNativeHapticFeedback.trigger('notificationSuccess', options);
    }
  }

  /**
   * Notification - Warning
   */
  static notificationWarning() {
    const {hapticEnabled} = usePreferencesStore.getState();
    if (hapticEnabled) {
      ReactNativeHapticFeedback.trigger('notificationWarning', options);
    }
  }

  /**
   * Notification - Error
   */
  static notificationError() {
    const {hapticEnabled} = usePreferencesStore.getState();
    if (hapticEnabled) {
      ReactNativeHapticFeedback.trigger('notificationError', options);
    }
  }
}
