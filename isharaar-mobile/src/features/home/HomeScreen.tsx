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
import type { ScreenProps } from '@/app/navigation/types';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Avatar } from '@/design/icons/avatars';
import { useTheme } from '@/design/theme';
import { space } from '@/design/tokens';
import { BooksPane } from '@/features/books/BooksPane';
import { BrowsePane } from '@/features/browse/BrowsePane';
import type { ChainTarget } from '@/features/chaincard/loadChainCard';
import { MyWordsPane } from '@/features/journal/MyWordsPane';
import { PlayPane } from '@/features/play/PlayPane';
import { ScanPane } from '@/features/scanner/ScanPane';
import { useTranslation } from '@/i18n';

type Pane = 'scan' | 'words' | 'browse' | 'books' | 'play';

export function HomeScreen({ navigation }: ScreenProps<'Home'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  const setProfile = useSession(s => s.setProfile);
  const [pane, setPane] = useState<Pane>('scan');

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

  const openParentArea = () => {
    if (profile.hasPin) {
      navigation.navigate('PinGate', { profileId: profile.id, next: 'ParentArea' });
    } else {
      // Only an adult without a personal PIN reaches this: under-18 profiles always have one.
      navigation.navigate('ParentArea');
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
      <View style={styles.topBar}>
        <Pressable
          testID="home-switch-learner"
          accessibilityRole="button"
          accessibilityLabel={t('home.switchLearner')}
          onPress={switchLearner}
          hitSlop={8}>
          <Avatar id={profile.avatar} size={48} />
        </Pressable>
        <AppText variant="title" style={styles.title} accessibilityRole="header">
          {tabs.find(tab => tab.id === pane)?.label}
        </AppText>
        <IconButton
          testID="home-parent"
          icon="lock"
          variant="ghost"
          accessibilityLabel={t('home.parentArea')}
          onPress={openParentArea}
        />
      </View>

      <View style={styles.body}>
        {pane === 'scan' ? <ScanPane onOpenWord={target => openWord(target, 'scan')} /> : null}
        {pane === 'words' ? <MyWordsPane onOpenWord={target => openWord(target, 'browse')} /> : null}
        {pane === 'browse' ? <BrowsePane /> : null}
        {pane === 'play' ? (
          <PlayPane
            onSignBack={() => navigation.navigate('SignBack')}
            onGame={mode => navigation.navigate('SignBack', { mode })}
            onGarden={() => navigation.navigate('Garden')}
            onTeachMummy={() => navigation.navigate('TeachMummy')}
            onTeacherWords={() => navigation.navigate('ScanAssignment')}
          />
        ) : null}
        {pane === 'books' ? (
          <BooksPane onOpenBook={book => navigation.navigate('BookReader', { bookId: book.id })} />
        ) : null}
      </View>

      <View style={[styles.tabBar, { borderTopColor: colors.border }]} accessibilityRole="tablist">
        {tabs.map(tab => (
          <IconButton
            key={tab.id}
            testID={`tab-${tab.id}`}
            icon={tab.icon}
            label={tab.label}
            accessibilityLabel={tab.label}
            selected={pane === tab.id}
            variant="ghost"
            onPress={() => setPane(tab.id)}
            style={styles.tab}
          />
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  topBar: { flexDirection: 'row', alignItems: 'center', gap: space(1.5), paddingHorizontal: space(2), paddingVertical: space(1) },
  title: { flex: 1 },
  body: { flex: 1, paddingHorizontal: space(2) },
  tabBar: { flexDirection: 'row', gap: space(1), paddingHorizontal: space(2), paddingTop: space(1), borderTopWidth: 1 },
  tab: { flex: 1 },
});
