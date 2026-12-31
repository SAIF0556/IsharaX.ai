/**
 * Tutor mode, part 1: a teacher (18+) manages their own profile: what they teach, fee, when they are
 * free, and whether they are taking students. A profile is reviewed before parents can see it.
 */
import React, { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { repos } from '@/data/repositories';
import { InvalidInputError } from '@/data/repositories/tutorsRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { useToast } from '@/design/components/Toast';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { AvailabilityGrid } from '@/features/tutors/AvailabilityGrid';
import { account, ACCOUNT_API_CONFIGURED } from '@/features/online/account';
import { syncTeacherProfile } from '@/features/online/account/teacherSync';
import { Chip } from '@/features/tutors/Chip';
import { can } from '@/features/tutors/rbac';
import { MAX_BIO, validateDraft, type DraftProblem } from '@/features/tutors/tutorRules';
import type { ContactMethod, DayAvailability, Slot, TutorDraft, TutorMode, TutorProfile } from '@/features/tutors/tutorTypes';
import { useActor } from '@/features/tutors/useActor';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { useLocalQuery } from '@/lib/useLocalQuery';

const CLASSES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const MODES: TutorMode[] = ['online', 'in_person', 'both'];
const CONTACTS: Array<{ value: ContactMethod; key: 'edit.contactNone' | 'edit.contactPhone' | 'edit.contactWhatsapp' }> = [
  { value: 'none', key: 'edit.contactNone' },
  { value: 'phone', key: 'edit.contactPhone' },
  { value: 'whatsapp', key: 'edit.contactWhatsapp' },
];
const PROBLEM_KEYS = {
  name: 'tutors.problem.name',
  bio: 'tutors.problem.bio',
  bioContact: 'tutors.problem.bioContact',
  subjects: 'tutors.problem.subjects',
  classes: 'tutors.problem.classes',
  city: 'tutors.problem.city',
  fee: 'tutors.problem.fee',
  experience: 'tutors.problem.experience',
  contact: 'tutors.problem.contact',
  availability: 'tutors.problem.availability',
} as const satisfies Record<DraftProblem, string>;

const EMPTY: TutorDraft = {
  displayName: '',
  bio: '',
  subjects: [],
  classes: [],
  mode: 'online',
  city: '',
  monthlyFeeInr: 0,
  experienceYears: 0,
  availability: [],
  accepting: true,
  contactMethod: 'none',
  contactValue: '',
};

const toDraft = (p: TutorProfile): TutorDraft => ({
  displayName: p.displayName,
  bio: p.bio,
  subjects: p.subjects,
  classes: p.classes,
  mode: p.mode,
  city: p.city,
  monthlyFeeInr: p.monthlyFeeInr,
  experienceYears: p.experienceYears,
  availability: p.availability,
  accepting: p.accepting,
  contactMethod: p.contactMethod,
  contactValue: p.contactValue,
});

const toggleSlot = (list: readonly DayAvailability[], day: number, slot: Slot): DayAvailability[] => {
  const existing = list.find(d => d.day === day);
  if (!existing) {
    return [...list, { day, slots: [slot] }];
  }
  const slots = existing.slots.includes(slot) ? existing.slots.filter(s => s !== slot) : [...existing.slots, slot];
  return list.map(d => (d.day === day ? { day, slots } : d));
};

export function TutorProfileScreen(_props: ScreenProps<'TutorProfile'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const actor = useActor('teacher');
  const showToast = useToast(s => s.show);
  const allowed = can(actor, 'tutors.manageOwnProfile');
  const { data: mine, reload } = useLocalQuery(() => (allowed ? repos().tutors.myProfile(actor) : Promise.resolve(null)), [actor, allowed]);
  const [draft, setDraft] = useState<TutorDraft>(EMPTY);
  const [subjectsText, setSubjectsText] = useState('');
  const [feeText, setFeeText] = useState('0');
  const [yearsText, setYearsText] = useState('0');
  const [problems, setProblems] = useState<DraftProblem[]>([]);
  // The keyboard's "next" key goes name → about, and subjects → city → fee → years (→ contact); the last says "done".
  // (About is several lines, so its Enter key starts a new line.)
  const bioRef = useRef<TextInput>(null);
  const cityRef = useRef<TextInput>(null);
  const feeRef = useRef<TextInput>(null);
  const yearsRef = useRef<TextInput>(null);
  const contactRef = useRef<TextInput>(null);

  useEffect(() => {
    if (mine) {
      setDraft(toDraft(mine));
      setSubjectsText(mine.subjects.join(', '));
      setFeeText(String(mine.monthlyFeeInr));
      setYearsText(String(mine.experienceYears));
    }
  }, [mine]);

  if (!allowed) {
    return (
      <Screen title={t('tutors.myProfile')} back>
        <AppText muted center>
          {t('tutors.adultOnly')}
        </AppText>
      </Screen>
    );
  }

  const set = <K extends keyof TutorDraft>(key: K, value: TutorDraft[K]) => setDraft(d => ({ ...d, [key]: value }));
  const current = (): TutorDraft => ({
    ...draft,
    subjects: subjectsText.split(',').map(s => s.trim()).filter(Boolean),
    monthlyFeeInr: /^\d+$/.test(feeText) ? Number(feeText) : -1,
    experienceYears: /^\d+$/.test(yearsText) ? Number(yearsText) : -1,
  });
  const locked = mine?.status === 'suspended';

  const save = async (): Promise<boolean> => {
    const next = current();
    const found = validateDraft(next);
    setProblems(found);
    if (found.length > 0) {
      return false;
    }
    try {
      await repos().tutors.saveMyProfile(actor, next);
      reload();
      // Saved on this phone first. With the account server on, also send it there if the teacher role is unlocked.
      if (ACCOUNT_API_CONFIGURED) {
        syncTeacherProfile(account(), next).catch(() => undefined);
      }
      return true;
    } catch (error) {
      if (error instanceof InvalidInputError) {
        setProblems(error.problems.filter((p): p is DraftProblem => p in PROBLEM_KEYS));
      } else {
        log.error('tutors.save_failed', { error: errorField(error) });
        showToast('close', t('boot.fatal'), 'tryAgain');
      }
      return false;
    }
  };

  const submit = async () => {
    if (await save()) {
      try {
        await repos().tutors.submitForReview(actor);
      } catch (error) {
        log.error('tutors.submit_failed', { error: errorField(error) });
        showToast('close', t('boot.fatal'), 'tryAgain');
        return;
      }
      if (ACCOUNT_API_CONFIGURED) {
        syncTeacherProfile(account(), current(), { submit: true }).catch(() => undefined);
      }
      reload();
      showToast('check', t('tutors.edit.saved'));
    }
  };
  const contactShown = draft.contactMethod !== 'none';

  return (
    <Screen title={t('tutors.myProfile')} back>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View testID="tutor-status" style={[styles.box, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
            <AppText variant="label">{t(`tutors.profileStatus.${mine?.status ?? 'draft'}`)}</AppText>
          </View>
          <AppText variant="label" muted>
            {t('tutors.reviewNote')}
          </AppText>

          <Field label={t('tutors.edit.name')}>
            <TextInput
              testID="edit-name"
              value={draft.displayName}
              onChangeText={v => set('displayName', v)}
              maxLength={40}
              editable={!locked}
              accessibilityLabel={t('tutors.edit.name')}
              autoComplete="name"
              textContentType="name"
              autoCapitalize="words"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => bioRef.current?.focus()}
              style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]}
            />
          </Field>
          <Field label={t('tutors.edit.bio')}>
            <TextInput ref={bioRef} testID="edit-bio" value={draft.bio} onChangeText={v => set('bio', v)} maxLength={MAX_BIO} multiline editable={!locked} accessibilityLabel={t('tutors.edit.bio')} style={[styles.input, styles.multiline, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]} />
          </Field>
          <Field label={t('tutors.edit.subjects')}>
            <TextInput
              testID="edit-subjects"
              value={subjectsText}
              onChangeText={setSubjectsText}
              editable={!locked}
              accessibilityLabel={t('tutors.edit.subjects')}
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => cityRef.current?.focus()}
              style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]}
            />
          </Field>
          <Field label={t('tutors.edit.classes')}>
            <View style={styles.chips}>
              {CLASSES.map(c => (
                <Chip
                  key={c}
                  testID={`edit-class-${c}`}
                  label={String(c)}
                  accessibilityLabel={t('onboarding.classN', { n: c })}
                  selected={draft.classes.includes(c)}
                  onPress={() => set('classes', draft.classes.includes(c) ? draft.classes.filter(x => x !== c) : [...draft.classes, c])}
                />
              ))}
            </View>
          </Field>
          <Field label={t('tutors.edit.mode')}>
            <View style={styles.chips}>
              {MODES.map(m => (
                <Chip key={m} testID={`edit-mode-${m}`} label={t(`tutors.mode.${m}`)} selected={draft.mode === m} onPress={() => set('mode', m)} />
              ))}
            </View>
          </Field>
          <Field label={t('tutors.edit.city')}>
            <TextInput
              ref={cityRef}
              testID="edit-city"
              value={draft.city}
              onChangeText={v => set('city', v)}
              maxLength={40}
              editable={!locked}
              accessibilityLabel={t('tutors.edit.city')}
              autoComplete="postal-address-locality"
              textContentType="addressCity"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => feeRef.current?.focus()}
              style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]}
            />
          </Field>
          <Field label={t('tutors.edit.fee')}>
            <TextInput
              ref={feeRef}
              testID="edit-fee"
              value={feeText}
              onChangeText={setFeeText}
              keyboardType="number-pad"
              maxLength={5}
              editable={!locked}
              accessibilityLabel={t('tutors.edit.fee')}
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => yearsRef.current?.focus()}
              style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]}
            />
          </Field>
          <Field label={t('tutors.edit.experience')}>
            <TextInput
              ref={yearsRef}
              testID="edit-years"
              value={yearsText}
              onChangeText={setYearsText}
              keyboardType="number-pad"
              maxLength={2}
              editable={!locked}
              accessibilityLabel={t('tutors.edit.experience')}
              returnKeyType={contactShown ? 'next' : 'done'}
              submitBehavior={contactShown ? 'submit' : 'blurAndSubmit'}
              onSubmitEditing={contactShown ? () => contactRef.current?.focus() : undefined}
              style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]}
            />
          </Field>
          <Field label={t('tutors.edit.availability')}>
            <AvailabilityGrid value={draft.availability} onToggle={(day, slot) => set('availability', toggleSlot(draft.availability, day, slot))} />
          </Field>
          <Chip testID="edit-accepting" label={t('tutors.edit.accepting')} selected={draft.accepting} onPress={() => set('accepting', !draft.accepting)} />
          <Field label={t('tutors.edit.contactMethod')}>
            <View style={styles.chips}>
              {CONTACTS.map(c => (
                <Chip key={c.value} testID={`edit-contact-${c.value}`} label={t(`tutors.${c.key}`)} selected={draft.contactMethod === c.value} onPress={() => set('contactMethod', c.value)} />
              ))}
            </View>
          </Field>
          {contactShown ? (
            <Field label={t('tutors.edit.contactValue')}>
              <TextInput
                ref={contactRef}
                testID="edit-contact-value"
                value={draft.contactValue}
                onChangeText={v => set('contactValue', v)}
                keyboardType="phone-pad"
                maxLength={16}
                editable={!locked}
                accessibilityLabel={t('tutors.edit.contactValue')}
                autoComplete="tel"
                textContentType="telephoneNumber"
                returnKeyType="done"
                style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]}
              />
            </Field>
          ) : null}

          {problems.length > 0 ? (
            <View testID="edit-problems" accessibilityLiveRegion="polite" style={styles.problems}>
              {problems.map(p => (
                <AppText key={p} variant="label">
                  {t(PROBLEM_KEYS[p])}
                </AppText>
              ))}
            </View>
          ) : null}

          {locked ? null : (
            <View style={styles.actions}>
              <IconButton
                testID="edit-save"
                icon="check"
                layout="row"
                label={t('tutors.edit.save')}
                accessibilityLabel={t('tutors.edit.save')}
                onPress={async () => {
                  if (await save()) {
                    showToast('check', t('tutors.edit.saved'));
                  }
                }}
              />
              {!mine || mine.status === 'draft' ? (
                <IconButton testID="edit-submit" icon="share" layout="row" variant="primary" label={t('tutors.edit.submit')} accessibilityLabel={t('tutors.edit.submit')} onPress={submit} />
              ) : null}
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={styles.field}>
      <AppText variant="label" muted>
        {label}
      </AppText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { gap: space(1.5), paddingBottom: space(3) },
  field: { gap: space(0.75) },
  box: { padding: space(1.5), borderRadius: radius.md, borderWidth: 1 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
  input: { minHeight: 56, borderWidth: 2, borderRadius: radius.md, paddingHorizontal: space(1.5), fontSize: 18 },
  multiline: { minHeight: 96, paddingTop: space(1), textAlignVertical: 'top' },
  problems: { gap: space(0.5) },
  actions: { gap: space(1) },
});
