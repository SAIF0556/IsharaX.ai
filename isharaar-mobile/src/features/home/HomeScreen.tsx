/**
 * Home shell (FE-1.2): Scan | My Words | Browse | Books | Play, with Scan first and default.
 * Large labelled icons at the bottom; no drawer, no hamburger, no hidden menus.
 * The parent area is behind a PIN; switching learner returns to the avatar picker.
 */
import { CommonActions, useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { BackHandler, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCurrentProfile, useSession } from '@/app/session';
import { repos } from '@/data/repositories';
import type { ScreenProps } from '@/app/navigation/types';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Avatar } from '@/design/icons/avatars';
import { useToast } from '@/design/components/Toast';
import { useTheme } from '@/design/theme';
import { radius, space, touch } from '@/design/tokens';
import { Icon } from '@/design/icons/Icon';
import { haptic } from '@/lib/haptics';
import { errorField, log } from '@/lib/logger';
import { BooksPane } from '@/features/books/BooksPane';
import { ReaderSignPopup, useReaderRoutes, useSaveWord, useSignPopup } from '@/features/books/readerActions';
import { BrowsePane } from '@/features/browse/BrowsePane';
import type { ChainTarget } from '@/features/chaincard/loadChainCard';
import { MyWordsPane } from '@/features/journal/MyWordsPane';
import { PlayPane } from '@/features/play/PlayPane';
import { ScanPane } from '@/features/scanner/ScanPane';
import { useSaveScan } from '@/features/scans/useSaveScan';
import type { CoachAction } from '@/features/study/studyCoach';
import { useStudyScope } from '@/features/study/useStudyScope';
import { useTranslation } from '@/i18n';

type Pane = 'scan' | 'words' | 'browse' | 'books' | 'play';

export function HomeScreen({ navigation }: ScreenProps<'Home'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  const setProfile = useSession(s => s.setProfile);
  const [pane, setPane] = useState<Pane>('scan');
  // The scanner reads a held picture or a photo like a book page, with the same pop-up and screens.
  const routes = useReaderRoutes(navigation);
  const { popup, openSign, closeSign } = useSignPopup();
  const saveWord = useSaveWord();
  const saveScan = useSaveScan();
  const study = useStudyScope();
  const classLine = study.scope
    ? t('study.classLine', { class: t('library.classN', { n: study.scope.klass }), medium: t(`library.medium.${study.scope.medium}`) })
    : null;

  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener('hardwareBackPress', () => {
        if (pane !== 'scan') {
          setPane('scan');
          return true;
        }
        return false;
      });
      return () => sub.remove();
    }, [pane]),
  );

  const openWord = useCallback(
    (target: ChainTarget, source: 'scan' | 'browse') => navigation.navigate('ChainCard', { target, source }),
    [navigation],
  );

  const switchLearner = () => {
    setProfile(null);
    navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'ProfilePicker' }] }));
  };

  const openParentArea = () => navigation.navigate('ParentArea');

  const runCoachAction = (action: CoachAction) => {
    switch (action.screen) {
      case 'SignBack':
        navigation.navigate('SignBack');
        return;
      case 'SignBackWords':
        navigation.navigate('SignBack', { wordIds: action.wordIds });
        return;
      case 'Hunt':
        navigation.navigate('Hunt', { wordIds: action.wordIds });
        return;
      case 'Mirror':
        navigation.navigate('Mirror', { wordId: action.wordId });
        return;
      case 'ChapterGamePlay':
        navigation.navigate('ChapterGamePlay', {
          klass: action.klass,
          subject: action.subject,
          chapter: action.chapter,
          gameId: action.gameId,
        });
        return;
    }
  };

  const tabs: ReadonlyArray<{ id: Pane; icon: 'scan' | 'words' | 'browse' | 'books' | 'games'; label: string }> = [
    { id: 'scan', icon: 'scan', label: t('home.scan') },
    { id: 'words', icon: 'words', label: t('home.myWords') },
    { id: 'browse', icon: 'browse', label: t('home.browse') },
    { id: 'books', icon: 'books', label: t('home.books') },
    { id: 'play', icon: 'games', label: t('home.play') },
  ];

  return (
    <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.topBar, { borderBottomColor: colors.border }]}>
        <Pressable
          testID="home-switch-learner"
          accessibilityRole="button"
          accessibilityLabel={t('home.switchLearner')}
          onPress={switchLearner}
          hitSlop={8}
          style={[styles.avatarButton, { borderColor: colors.border, backgroundColor: colors.surface }]}>
          <Avatar id={profile.avatar} size={44} />
        </Pressable>
        <View style={styles.title}>
          <AppText variant="title" accessibilityRole="header">
            {tabs.find(tab => tab.id === pane)?.label}
          </AppText>
          {classLine ? (
            <AppText testID="home-class" variant="label" muted>
              {classLine}
            </AppText>
          ) : null}
        </View>
        <IconButton
          testID="home-parent"
          icon="lock"
          variant="ghost"
          accessibilityLabel={t('home.parentArea')}
          onPress={openParentArea}
        />
      </View>

      <View style={styles.body}>
        {pane === 'scan' ? (
          <ScanPane
            onOpenWord={target => openWord(target, 'scan')}
            onOpenLibrarySign={sign => openSign(sign.videos, sign.text, sign.viaEnglish)}
            onOpenSentence={routes.openSentence}
            onPlayWords={routes.playWords}
            onSaveWord={saveWord}
            onSaveScan={saveScan}
            paused={popup !== null}
          />
        ) : null}
        {pane === 'words' ? (
          <MyWordsPane
            onOpenWord={target => openWord(target, 'browse')}
            onOpenSign={async driveId => {
              try {
                const sign = (await repos().library?.byDriveIds([driveId]))?.[0];
                if (sign) {
                  navigation.navigate('LibraryVideo', { videoId: sign.id });
                } else {
                  useToast.getState().show('hand', t('library.playFailed'));
                }
              } catch (error) {
                log.error('home.open_sign_failed', { error: errorField(error) });
                useToast.getState().show('hand', t('library.playFailed'));
              }
            }}
          />
        ) : null}
        {pane === 'browse' ? <BrowsePane /> : null}
        {pane === 'play' ? (
          <PlayPane
            onSignBack={() => navigation.navigate('SignBack')}
            onGame={mode => navigation.navigate('SignBack', { mode })}
            onGarden={() => navigation.navigate('Garden')}
            onHunt={() => navigation.navigate('Hunt')}
            onTeachMummy={() => navigation.navigate('TeachMummy')}
            onTeacherWords={() => navigation.navigate('ScanAssignment')}
            onSignName={() => navigation.navigate('SignName')}
            onChapterGames={() => navigation.navigate('ChapterGames')}
            onCoachAction={runCoachAction}
          />
        ) : null}
        {pane === 'books' ? (
          <BooksPane
            onOpenBook={book => navigation.navigate('BookReader', { bookId: book.id })}
            onLearnBook={chapter => navigation.navigate('ConceptList', { klass: chapter.klass ?? 6, chapter: chapter.number, subject: chapter.subject })}
            onOpenScan={scan => navigation.navigate('SavedScan', { scanId: scan.id })}
          />
        ) : null}
      </View>

      <View
        style={[styles.tabBar, { backgroundColor: colors.surface, borderColor: colors.border }]}
        accessibilityRole="tablist">
        {tabs.map(tab => {
          const active = pane === tab.id;
          return (
            <Pressable
              key={tab.id}
              testID={`tab-${tab.id}`}
              accessibilityRole="tab"
              accessibilityLabel={tab.label}
              accessibilityState={{ selected: active }}
              onPress={() => {
                haptic('tapConfirm');
                setPane(tab.id);
              }}
              style={styles.tab}>
              {/* The active tab is an outlined, tinted tile (Duolingo-style), so it never relies on colour alone. */}
              {({ pressed }) => (
                <>
                  <View
                    style={[
                      styles.tabPill,
                      active && { backgroundColor: colors.infoTint, borderColor: colors.infoBorder },
                      pressed && styles.tabPressed,
                    ]}>
                    <Icon name={tab.icon} color={active ? colors.infoText : colors.textMuted} size={28} />
                  </View>
                  <AppText variant="label" color={active ? colors.infoText : colors.textMuted} numberOfLines={2} center style={styles.tabLabel}>
                    {tab.label}
                  </AppText>
                </>
              )}
            </Pressable>
          );
        })}
      </View>
      {popup ? <ReaderSignPopup popup={popup} onClose={closeSign} onOpenCard={routes.openCard} /> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(1.5),
    paddingHorizontal: space(2),
    paddingVertical: space(1),
    borderBottomWidth: 1,
  },
  avatarButton: {
    width: touch.min,
    height: touch.min,
    borderRadius: radius.pill,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { flex: 1 },
  body: { flex: 1, paddingHorizontal: space(2) },
  tabBar: {
    flexDirection: 'row',
    gap: space(0.5),
    paddingHorizontal: space(1),
    paddingTop: space(1),
    paddingBottom: space(0.5),
    borderTopWidth: 2,
  },
  tab: { flex: 1, alignItems: 'center', gap: space(0.25), minHeight: touch.min },
  tabPill: {
    width: 64,
    height: 40,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabPressed: { transform: [{ scale: 0.92 }] },
  tabLabel: { fontSize: 13 },
});
