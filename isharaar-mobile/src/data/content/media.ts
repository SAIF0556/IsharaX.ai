/**
 * Resolves pack-relative media paths to URIs that both ExoPlayer (react-native-video) and
 * Glide (expo-image) can read.
 *
 * Starter content ships in an install-time Play Asset Delivery pack (FE-1.8), which Android
 * exposes through the normal AssetManager, with the same `assets/starter/` path as the
 * sideloaded-APK fallback. `file:///android_asset/` is understood by both players.
 * Chapter packs (Phase 3) will resolve to app-private files under /packs/<id>/ instead.
 */
export const STARTER_MEDIA_ROOT = 'file:///android_asset/starter/';

export function mediaUri(relativePath: string | null | undefined, root: string = STARTER_MEDIA_ROOT): string | null {
  if (!relativePath) {
    return null;
  }
  if (relativePath.includes('..') || relativePath.startsWith('/')) {
    // Pack paths are relative and pre-verified; anything else is a corrupt or hostile pack.
    return null;
  }
  return root + relativePath;
}
