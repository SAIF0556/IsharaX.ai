/**
 * Feedback and inquiry messages are sent by the learner's own email app: the form builds the email and
 * opens it, and the person presses Send. The app has no server and keeps no copy.
 */
export type FormKind = 'feedback' | 'inquiry';

export const FEEDBACK_RATINGS = ['great', 'ok', 'poor'] as const;
export type FeedbackRating = (typeof FEEDBACK_RATINGS)[number];

export const FEEDBACK_AREAS = ['scan', 'words', 'books', 'library', 'play', 'other'] as const;
export type FeedbackArea = (typeof FEEDBACK_AREAS)[number];

export const INQUIRY_TOPICS = ['using', 'content', 'books', 'privacy', 'other'] as const;
export type InquiryTopic = (typeof INQUIRY_TOPICS)[number];

export const MAX_MESSAGE = 1000;
export const MIN_INQUIRY = 10;

export interface AppInfo {
  version: string;
  android: string;
  device: string;
}

export interface FormValues {
  kind: FormKind;
  rating?: FeedbackRating;
  area?: FeedbackArea;
  topic?: InquiryTopic;
  message: string;
  /** Where to reply. Optional. */
  replyTo: string;
  includeInfo: boolean;
}

export type FormProblem = 'empty' | 'tooShort' | 'tooLong' | 'topic' | 'email';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** What is missing before the form can be sent. Empty means it is ready. */
export function checkForm(v: FormValues): FormProblem[] {
  const problems: FormProblem[] = [];
  const message = v.message.trim();
  if (v.message.length > MAX_MESSAGE) {
    problems.push('tooLong');
  }
  if (v.kind === 'feedback') {
    if (!v.rating && message === '') {
      problems.push('empty');
    }
  } else {
    if (!v.topic) {
      problems.push('topic');
    }
    if (message.length < MIN_INQUIRY) {
      problems.push(message === '' ? 'empty' : 'tooShort');
    }
  }
  if (v.replyTo.trim() !== '' && !EMAIL.test(v.replyTo.trim())) {
    problems.push('email');
  }
  return problems;
}

export const RATING_TEXT: Record<FeedbackRating, string> = { great: 'Great', ok: 'OK', poor: 'Not good' };
export const AREA_TEXT: Record<FeedbackArea, string> = { scan: 'Scan', words: 'My words', books: 'Books', library: 'Signs library', play: 'Play', other: 'Other' };
export const TOPIC_TEXT: Record<InquiryTopic, string> = { using: 'Using the app', content: 'Content and signs', books: 'Books and permissions', privacy: 'Privacy', other: 'Other' };

/** The details added when the person allows it: no ids, no name, nothing that identifies the phone's owner. */
export function infoLines(info: AppInfo): string[] {
  return [`App version: ${info.version}`, `Android: ${info.android}`, `Phone: ${info.device}`];
}

export function buildEmail(v: FormValues, info: AppInfo): { subject: string; body: string } {
  const tag = v.kind === 'feedback' ? [v.rating ? RATING_TEXT[v.rating] : null, v.area ? AREA_TEXT[v.area] : null] : [v.topic ? TOPIC_TEXT[v.topic] : null];
  const subject = `[IsharaX.ai ${v.kind}] ${tag.filter(Boolean).join(' - ')}`.trim();
  const lines: string[] = [];
  if (v.kind === 'feedback') {
    lines.push(`How is the app: ${v.rating ? RATING_TEXT[v.rating] : '-'}`, `About: ${v.area ? AREA_TEXT[v.area] : '-'}`);
  } else {
    lines.push(`Topic: ${v.topic ? TOPIC_TEXT[v.topic] : '-'}`);
  }
  lines.push('', v.message.trim(), '');
  if (v.replyTo.trim()) {
    lines.push(`Reply to: ${v.replyTo.trim()}`);
  }
  if (v.includeInfo) {
    lines.push('', '---', ...infoLines(info));
  }
  return { subject, body: lines.join('\n') };
}

/** `mailto:` link with the subject and body encoded. */
export function mailtoUrl(to: string, mail: { subject: string; body: string }): string {
  return `mailto:${to}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.body)}`;
}
