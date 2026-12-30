import { Share } from 'react-native';
import { settings } from '@/data/kv/settings';
import NativeIsharaSecure from '@/native/NativeIsharaSecure';
import { canShare, shareText } from '@/lib/share';
import { readOnline } from '@/lib/useOnline';

describe('share', () => {
  afterEach(() => {
    settings.setShareEnabled(false);
    jest.restoreAllMocks();
  });

  it('is off until a parent turns it on, and then sends nothing', async () => {
    const share = jest.spyOn(Share, 'share').mockResolvedValue({ action: Share.sharedAction });
    expect(canShare()).toBe(false);
    expect(await shareText('Learn the sign for "apple"')).toBe(false);
    expect(share).not.toHaveBeenCalled();
  });

  it('opens the share sheet with just the message once a parent allows it', async () => {
    const share = jest.spyOn(Share, 'share').mockResolvedValue({ action: Share.sharedAction });
    settings.setShareEnabled(true);
    expect(await shareText('Learn the sign for "apple"')).toBe(true);
    expect(share).toHaveBeenCalledWith({ message: 'Learn the sign for "apple"' });
  });

  const study = (startedAt: number, endsAt: number) =>
    settings.setStudySession({ profileId: 'p1', startedAt, endsAt, lockRequested: false, pinned: false, buzzCount: 0 });

  it('a session whose start is in the future is not active', () => {
    settings.setShareEnabled(true);
    study(Date.now() + 60_000, Date.now() + 30 * 60_000);
    expect(canShare()).toBe(true);
    settings.setStudySession(null);
  });

  it('a session ending more than 60 minutes ahead is not active', () => {
    settings.setShareEnabled(true);
    study(Date.now() - 1_000, Date.now() + 61 * 60_000);
    expect(canShare()).toBe(true);
    settings.setStudySession(null);
  });

  it('reports a dismissed or failed share as not shared', async () => {
    settings.setShareEnabled(true);
    jest.spyOn(Share, 'share').mockResolvedValueOnce({ action: Share.dismissedAction });
    expect(await shareText('x')).toBe(false);
    jest.spyOn(Share, 'share').mockRejectedValueOnce(new Error('no app'));
    expect(await shareText('x')).toBe(false);
  });
});

describe('online check', () => {
  afterEach(() => jest.restoreAllMocks());

  it('follows what the phone reports', () => {
    jest.spyOn(NativeIsharaSecure, 'isOnline').mockReturnValue(false);
    expect(readOnline()).toBe(false);
    jest.spyOn(NativeIsharaSecure, 'isOnline').mockReturnValue(true);
    expect(readOnline()).toBe(true);
  });

  it('assumes online when it cannot be read, so nothing is blocked by mistake', () => {
    jest.spyOn(NativeIsharaSecure, 'isOnline').mockImplementation(() => {
      throw new Error('unavailable');
    });
    expect(readOnline()).toBe(true);
  });
});
