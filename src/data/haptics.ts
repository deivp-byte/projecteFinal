import { Haptics, ImpactStyle } from '@capacitor/haptics';

export function activarHaptics(): void {
  void Haptics.impact({ style: ImpactStyle.Light }).catch((error: unknown) => {
    console.error('No s’ha pogut activar la vibració hàptica.', error);
  });
}
