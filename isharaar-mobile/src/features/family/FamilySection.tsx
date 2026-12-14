/**
 * Family controls inside the PIN-gated parent area (FE-2.5). Consent branches:
 * - An under-18 learner's parent links a parent profile here, behind the learner's PIN.
 * - An adult learner links, and switches family access on or off, only from their own
 *   session, with an explicit yes. A parent profile cannot create or widen that access.
 */
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { useCurrentProfile } from '@/app/session';
import { repos } from '@/data/repositories';
import type { FamilyLink } from '@/data/repositories/familyRepo';
import type { Profile } from '@/data/repositories/profilesRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { useToast } from '@/design/components/Toast';
import { Avatar } from '@/design/icons/avatars';
import { Icon, type IconName } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space, touch } from '@/design/tokens';
import { linkNeedsOwnConsent } from '@/features/family/familyAccess';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { useLocalQuery } from '@/lib/useLocalQuery';

const DISABLED_OPACITY = 0.5;
const FULL_OPACITY = 1;

interface FamilyData {
  profiles: Profile[];
  asParent: FamilyLink[];
  asChild: FamilyLink[];
}

export function FamilySection() {
  const { t } = useTranslation();
  const me = useCurrentProfile();
  const navigation = useNavigation();
  const showToast = useToast(s => s.show);
  const { data, reload } = useLocalQuery<FamilyData>(async () => {
    const r = repos();
    return {
      profiles: await r.profiles.list(),
      asParent: await r.family.linksForParent(me.id),
      asChild: await r.family.linksForChild(me.id),
    };
  }, [me.id]);

  if (!data) {
    return null;
  }
  const byId = new Map(data.profiles.map(p => [p.id, p]));
  const adultsToLink = data.profiles.filter(p => p.ageBand === '18plus' && p.id !== me.id);
  const linkedParentIds = new Set(data.asChild.map(l => l.parentProfileId));

  const run = async (op: () => Promise<unknown>) => {
    try {
      await op();
    } catch (error) {
      log.error('family.write_failed', { error: errorField(error) });
      showToast('close', t('boot.fatal'));
    } finally {
      reload();
    }
  };

  const link = (parent: Profile) => {
    const create = () => run(() => repos().family.link(me.id, parent.id, Date.now(), true));
    if (linkNeedsOwnConsent(me.ageBand)) {
      Alert.alert(t('family.allowTitle'), t('family.allowBody'), [
        { text: t('common.cancel'), style: 'cancel' },
        { text: t('family.allowYes'), onPress: create },
      ]);
    } else {
      create();
    }
  };

  const setAllows = (parentId: string, allows: boolean) =>
    run(() => repos().family.setChildAllows(me.id, parentId, allows));

  return (
    <View style={styles.root}>
      {me.ageBand === 'u18' ? (
        <IconButton
          testID="family-open-own"
          icon="words"
          layout="row"
          label={t('family.practiceWeek')}
          accessibilityLabel={t('family.practiceWeek')}
          onPress={() => navigation.navigate('FamilyWeek', { childId: me.id })}
        />
      ) : null}

      {data.asParent.length > 0 ? (
        <View style={styles.group}>
          <AppText variant="label" muted>
            {t('family.linkedChildren')}
          </AppText>
          <View style={styles.row}>
            {data.asParent.map((l, i) => {
              const child = byId.get(l.childProfileId);
              const open = child && (child.ageBand === 'u18' || l.childAllows);
              return child ? (
                <AvatarButton
                  key={l.childProfileId}
                  avatar={child.avatar}
                  badge={open ? 'words' : 'lock'}
                  accessibilityLabel={open ? t('family.openChild', { number: i + 1 }) : t('family.hiddenByLearner')}
                  disabled={!open}
                  onPress={() => navigation.navigate('FamilyWeek', { childId: child.id })}
                />
              ) : null;
            })}
          </View>
        </View>
      ) : null}

      {adultsToLink.length > 0 ? (
        <View style={styles.group}>
          <AppText variant="label" muted>
            {t('family.linkParent')}
          </AppText>
          <View style={styles.row}>
            {adultsToLink.map(p =>
              linkedParentIds.has(p.id) ? (
                <AvatarButton
                  key={p.id}
                  avatar={p.avatar}
                  badge="close"
                  accessibilityLabel={t('family.unlink')}
                  onPress={() => run(() => repos().family.unlink(me.id, p.id))}
                />
              ) : (
                <AvatarButton
                  key={p.id}
                  testID={`family-link-${p.id}`}
                  avatar={p.avatar}
                  badge="plus"
                  accessibilityLabel={t('family.linkParent')}
                  onPress={() => link(p)}
                />
              ),
            )}
          </View>
        </View>
      ) : (
        me.ageBand === 'u18' && <AppText muted>{t('family.noAdults')}</AppText>
      )}

      {me.ageBand === '18plus'
        ? data.asChild.map(l => (
            <IconButton
              key={l.parentProfileId}
              testID={`family-allow-${l.parentProfileId}`}
              icon={l.childAllows ? 'check' : 'lock'}
              layout="row"
              label={l.childAllows ? t('family.allowOn') : t('family.allowOff')}
              accessibilityLabel={l.childAllows ? t('family.allowOn') : t('family.allowOff')}
              selected={l.childAllows}
              onPress={() => setAllows(l.parentProfileId, !l.childAllows)}
            />
          ))
        : null}
    </View>
  );
}

function AvatarButton({
  avatar,
  badge,
  accessibilityLabel,
  disabled,
  onPress,
  testID,
}: {
  avatar: string;
  badge: IconName;
  accessibilityLabel: string;
  disabled?: boolean;
  onPress: () => void;
  testID?: string;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: Boolean(disabled) }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.avatarButton, { backgroundColor: colors.surface, borderColor: colors.border, opacity: disabled ? DISABLED_OPACITY : FULL_OPACITY }]}>
      <Avatar id={avatar} size={40} />
      <Icon name={badge} color={colors.text} size={22} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  avatarButton: {
    minWidth: touch.min,
    minHeight: touch.min,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(1),
    paddingHorizontal: space(1),
    borderRadius: radius.md,
    borderWidth: 1.5,
  },
  root: { gap: space(1.5), alignSelf: 'stretch' },
  group: { gap: space(1) },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1), alignItems: 'center' },
});
