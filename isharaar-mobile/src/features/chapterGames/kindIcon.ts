import type { GameKind } from '@/chapterGames/types';
import type { IconName } from '@/design/icons/Icon';

/** The icon shown with each kind of game (always next to the kind's name in words). */
export const KIND_ICON: Record<GameKind, IconName> = {
  quiz: 'question',
  true_false: 'thumbUp',
  match: 'browse',
  order: 'stepForward',
  sort: 'books',
  fill_blank: 'words',
  sign_match: 'hand',
};
