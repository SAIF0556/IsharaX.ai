import NativeIsharaSecure from '@/native/NativeIsharaSecure';
import { APP_VERSION, contentInstallKey } from '@/app/version';

describe('contentInstallKey (starter.db refresh)', () => {
  it('includes the Android build number, so every Play upload re-copies starter.db', () => {
    (NativeIsharaSecure.getBuildNumber as jest.Mock).mockReturnValueOnce(4);
    expect(contentInstallKey()).toBe(`${APP_VERSION}+4`);
  });

  it('changes when only the build number changes', () => {
    (NativeIsharaSecure.getBuildNumber as jest.Mock).mockReturnValueOnce(4).mockReturnValueOnce(5);
    expect(contentInstallKey()).not.toBe(contentInstallKey());
  });
});
