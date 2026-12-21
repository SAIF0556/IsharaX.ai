/**
 * Teacher Mode (Frontend Tech Doc FE-3.6, FE-3.7): PIN-protected on top of onboarding (the
 * profile PIN was removed in docs/onboarding.md §5).
 * A teacher picks an installed chapter, chooses words and shows a QR code. The code carries
 * word IDs only; no names, no roster, no network. The school's default regional sign is also
 * set here, and the profile's own weekly practice plan (AGENT-03 Part B) can be made after the PIN.
 */
import { FlashList } from '@shopify/flash-list';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { useCurrentProfile, useSession } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { mediaUri } from '@/data/content/media';
import { repos } from '@/data/repositories';
import type { InstalledPackRow } from '@/data/repositories/packsRepo';
import type { Word } from '@/data/repositories/wordsRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { PinPad } from '@/design/components/PinPad';
import { Screen } from '@/design/components/Screen';
import { Tile } from '@/design/components/Tile';
import { useToast } from '@/design/components/Toast';
import { space } from '@/design/tokens';
import { makeStudySummary } from '@/features/parent/makeStudySummary';
import { StudySummaryCard } from '@/features/parent/StudySummaryCard';
import { pinService } from '@/features/pin';
import { wordLabel } from '@/features/play/clips';
import { encodeAssignment } from '@/features/teacher/qrCodec';
import { teacherPinService } from '@/features/teacher/teacherPin';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { useLocalQuery } from '@/lib/useLocalQuery';

const CLASS_GRADES = [6, 7, 8] as const;

type Stage =
  | { kind: 'pin' }
  | { kind: 'packs' }
  | { kind: 'words'; pack: InstalledPackRow; words: Word[]; selected: ReadonlySet<string> }
  | { kind: 'codes'; codes: string[]; index: number };

export function TeacherScreen({ navigation }: ScreenProps<'Teacher'>) {
  const { t } = useTranslation();
  const profile = useCurrentProfile();
  const showToast = useToast(s => s.show);
  const { data, reload } = useLocalQuery(async () => ({
    teacher: await repos().teacher.get(profile.id),
    packs: (await repos().packs.list()).filter(p => p.kind === 'chapter'),
  }), [profile.id]);
  const [stage, setStage] = useState<Stage>({ kind: 'pin' });

  if (!data) {
    return <Screen title={t('teacher.title')} back>{null}</Screen>;
  }
  if (!data.teacher) {
    return <Setup profileId={profile.id} onDone={reload} />;
  }
  if (stage.kind === 'pin') {
    return (
      <PinStep
        profileId={profile.id}
        onOk={() => setStage({ kind: 'packs' })}
        onCancel={() => navigation.goBack()}
      />
    );
  }
  if (stage.kind === 'packs') {
    return <PackStep packs={data.packs} onPick={async pack => {
      try {
        const ids = await repos().packs.chapterWordIds(pack.id);
        const words = await repos().words.getMany(ids);
        setStage({ kind: 'words', pack, words, selected: new Set(words.map(w => w.id)) });
      } catch (error) {
        log.error('teacher.load_pack_failed', { error: errorField(error) });
        showToast('close', t('boot.fatal'), 'tryAgain');
      }
    }} teacherId={profile.id} />;
  }
  if (stage.kind === 'words') {
    return (
      <WordStep
        stage={stage}
        onChange={selected => setStage({ ...stage, selected })}
        onMake={() => {
          const codes = encodeAssignment({ packId: stage.pack.id, wordIds: [...stage.selected] });
          setStage({ kind: 'codes', codes, index: 0 });
        }}
      />
    );
  }
  return <CodeStep stage={stage} onIndex={index => setStage({ ...stage, index })} onDone={() => setStage({ kind: 'packs' })} />;
}

function Setup({ profileId, onDone }: { profileId: string; onDone: () => void }) {
  const { t } = useTranslation();
  const showToast = useToast(s => s.show);
  const [grade, setGrade] = useState<number>(6);
  const [pin, setPin] = useState('');
  const [busy, setBusy] = useState(false);
  const valid = /^\d{4,6}$/.test(pin);
  const create = async () => {
    if (!valid || busy) {
      return;
    }
    setBusy(true);
    try {
      const hashed = await pinService().hashNewPin(pin);
      await repos().teacher.create(profileId, hashed, t('teacher.classOption', { grade }));
      onDone();
    } catch (error) {
      log.error('teacher.create_failed', { error: errorField(error) });
      showToast('close', t('boot.fatal'), 'tryAgain');
    } finally {
      setBusy(false);
    }
  };
  return (
    <Screen title={t('teacher.title')} back>
      <ScrollView contentContainerStyle={styles.content}>
        <AppText>{t('teacher.setupIntro')}</AppText>
        <AppText variant="label" muted>
          {t('teacher.classLabel')}
        </AppText>
        <View style={styles.row}>
          {CLASS_GRADES.map(g => (
            <IconButton
              key={g}
              icon="words"
              layout="row"
              label={t('teacher.classOption', { grade: g })}
              accessibilityLabel={t('teacher.classOption', { grade: g })}
              selected={grade === g}
              onPress={() => setGrade(g)}
            />
          ))}
        </View>
        <AppText variant="label" muted>
          {t('teacher.enterPin')}
        </AppText>
        {/* The keypad's tick does the same as the button below (it used to do nothing). */}
        <PinPad value={pin} onChange={setPin} onSubmit={create} disabled={busy} />
        <IconButton
          testID="teacher-create"
          icon="check"
          variant="primary"
          layout="row"
          disabled={!valid || busy}
          label={t('teacher.create')}
          accessibilityLabel={t('teacher.create')}
          onPress={create}
        />
      </ScrollView>
    </Screen>
  );
}

function PinStep({ profileId, onOk, onCancel }: { profileId: string; onOk: () => void; onCancel: () => void }) {
  const { t } = useTranslation();
  const [pin, setPin] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    setBusy(true);
    try {
      const result = await teacherPinService().verify(profileId, pin);
      setPin('');
      if (result.kind === 'ok') {
        onOk();
      } else if (result.kind === 'locked' || (result.kind === 'wrong' && result.lockedUntil > 0)) {
        const until = result.kind === 'locked' || result.kind === 'wrong' ? result.lockedUntil : 0;
        setMessage(t('pin.locked', { seconds: Math.max(1, Math.ceil((until - Date.now()) / 1000)) }));
      } else {
        setMessage(t('pin.wrong'));
      }
    } catch (error) {
      log.error('teacher.pin_failed', { error: errorField(error) });
      setMessage(t('pin.wrong'));
    } finally {
      setBusy(false);
    }
  };
  return (
    <Screen title={t('teacher.enterPin')} back>
      {/* Scrolls so the keypad is never cut off at 200% font. */}
      <ScrollView contentContainerStyle={styles.content}>
        {message ? (
          <AppText testID="teacher-pin-message" center accessibilityLiveRegion="polite">
            {message}
          </AppText>
        ) : null}
        <PinPad value={pin} onChange={setPin} onSubmit={submit} disabled={busy} />
        <IconButton icon="back" variant="ghost" accessibilityLabel={t('common.cancel')} onPress={onCancel} />
      </ScrollView>
    </Screen>
  );
}

function PackStep({ packs, onPick, teacherId }: { packs: InstalledPackRow[]; onPick: (p: InstalledPackRow) => void; teacherId: string }) {
  const { t } = useTranslation();
  const showToast = useToast(s => s.show);
  const language = useSession(s => s.language);
  const [region, setRegion] = useState<string | null>(null);
  const { data } = useLocalQuery(() => repos().teacher.schoolDefaultRegion(), [teacherId, region]);
  return (
    <Screen title={t('teacher.pickPack')} back>
      <ScrollView contentContainerStyle={styles.content}>
        {/* The plan is for the profile using Teacher Mode, the same one the screen reads everywhere: this phone
            keeps no roster, and students' practice stays on their own phones. */}
        <StudySummaryCard profileId={teacherId} lang={language} make={makeStudySummary} />
        {packs.length === 0 ? <AppText muted>{t('teacher.noPacks')}</AppText> : null}
        {packs.map(pack => (
          <IconButton
            key={pack.id}
            testID={`teacher-pack-${pack.id}`}
            icon="books"
            layout="row"
            label={t('teacher.chapterName', { subject: pack.subject ?? '', chapter: pack.chapter ?? '' })}
            accessibilityLabel={t('teacher.chapterName', { subject: pack.subject ?? '', chapter: pack.chapter ?? '' })}
            onPress={() => onPick(pack)}
          />
        ))}
        <AppText variant="label" muted>
          {t('teacher.region')}
        </AppText>
        <View style={styles.row}>
          <IconButton
            icon="hand"
            layout="row"
            label={t('teacher.regionStandard')}
            accessibilityLabel={t('teacher.regionStandard')}
            selected={(region ?? data) === 'standard'}
            onPress={async () => {
              try {
                await repos().teacher.setSchoolDefaultRegion(teacherId, 'standard');
                setRegion('standard');
              } catch (error) {
                log.error('teacher.region_failed', { error: errorField(error) });
                showToast('close', t('boot.fatal'), 'tryAgain');
              }
            }}
          />
        </View>
        <AppText muted>{t('teacher.noRegions')}</AppText>
      </ScrollView>
    </Screen>
  );
}

function WordStep({ stage, onChange, onMake }: { stage: Extract<Stage, { kind: 'words' }>; onChange: (s: ReadonlySet<string>) => void; onMake: () => void }) {
  const { t } = useTranslation();
  const language = useSession(s => s.language);
  const toggle = (id: string) => {
    const next = new Set(stage.selected);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    onChange(next);
  };
  return (
    <Screen title={t('teacher.pickWords')} back>
      <View style={styles.row}>
        <IconButton
          icon="check"
          layout="row"
          label={t('teacher.selectAll')}
          accessibilityLabel={t('teacher.selectAll')}
          selected={stage.selected.size === stage.words.length}
          onPress={() => onChange(stage.selected.size === stage.words.length ? new Set() : new Set(stage.words.map(w => w.id)))}
        />
      </View>
      <FlashList
        data={stage.words}
        numColumns={3}
        extraData={stage.selected}
        keyExtractor={w => w.id}
        renderItem={({ item }) => (
          <Tile
            label={wordLabel(item, language)}
            accessibilityLabel={wordLabel(item, language)}
            pictureUri={mediaUri(item.picture)}
            starred={stage.selected.has(item.id)}
            selected={stage.selected.has(item.id)}
            onPress={() => toggle(item.id)}
          />
        )}
      />
      <IconButton
        testID="teacher-make-code"
        icon="scan"
        variant="primary"
        layout="row"
        disabled={stage.selected.size === 0}
        label={t('teacher.makeCode')}
        accessibilityLabel={t('teacher.makeCode')}
        onPress={onMake}
        style={styles.bottom}
      />
    </Screen>
  );
}

function CodeStep({ stage, onIndex, onDone }: { stage: Extract<Stage, { kind: 'codes' }>; onIndex: (i: number) => void; onDone: () => void }) {
  const { t } = useTranslation();
  const last = stage.index === stage.codes.length - 1;
  return (
    <Screen title={t('teacher.makeCode')} back>
      {/* Scrolls only when the code and text no longer fit (200% font). */}
      <ScrollView contentContainerStyle={styles.codeBox}>
        <View style={styles.qr}>
          <QRCode value={stage.codes[stage.index] as string} size={260} ecl="M" color="#000000" backgroundColor="#FFFFFF" />
        </View>
        {stage.codes.length > 1 ? (
          <AppText variant="title" center>
            {t('teacher.codeOf', { part: stage.index + 1, total: stage.codes.length })}
          </AppText>
        ) : null}
        <AppText muted center>
          {t('teacher.codeHint')}
        </AppText>
        {/* Navigation, so icon only (audit W-10 rule); the words stay as the spoken label. */}
        <IconButton
          testID="teacher-next-code"
          icon={last ? 'check' : 'stepForward'}
          variant="primary"
          size="lg"
          accessibilityLabel={last ? t('play.done') : t('teacher.next')}
          onPress={() => (last ? onDone() : onIndex(stage.index + 1))}
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(2), paddingBottom: space(4) },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
  bottom: { marginVertical: space(1) },
  codeBox: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: space(2), paddingBottom: space(2) },
  // A QR code needs a white quiet zone in every theme, including high contrast.
  qr: { padding: space(2), borderRadius: 16, backgroundColor: '#FFFFFF' },
});
