import { buildEmail, checkForm, infoLines, MAX_MESSAGE, mailtoUrl, type AppInfo, type FormValues } from '@/features/feedback/feedbackEmail';

const info: AppInfo = { version: '0.1.0', android: '15', device: 'Google Pixel 7' };
const form = (over: Partial<FormValues> = {}): FormValues => ({ kind: 'feedback', message: '', replyTo: '', includeInfo: true, ...over });

describe('checkForm', () => {
  it('needs a rating or a message for feedback', () => {
    expect(checkForm(form())).toEqual(['empty']);
    expect(checkForm(form({ rating: 'great' }))).toEqual([]);
    expect(checkForm(form({ message: 'Loved the Maths lessons' }))).toEqual([]);
  });

  it('needs a topic and a real question for an inquiry', () => {
    expect(checkForm(form({ kind: 'inquiry' }))).toEqual(['topic', 'empty']);
    expect(checkForm(form({ kind: 'inquiry', topic: 'privacy', message: 'hi' }))).toEqual(['tooShort']);
    expect(checkForm(form({ kind: 'inquiry', topic: 'privacy', message: 'Where is my data kept?' }))).toEqual([]);
  });

  it('checks the reply address only when one is given, and caps the message', () => {
    expect(checkForm(form({ rating: 'ok', replyTo: 'not an email' }))).toEqual(['email']);
    expect(checkForm(form({ rating: 'ok', replyTo: ' a@b.co ' }))).toEqual([]);
    expect(checkForm(form({ rating: 'ok', message: 'x'.repeat(MAX_MESSAGE + 1) }))).toEqual(['tooLong']);
  });
});

describe('buildEmail', () => {
  it('writes feedback with the choices, the message, the reply address and the phone details', () => {
    const mail = buildEmail(form({ rating: 'poor', area: 'books', message: ' Pages load slowly. ', replyTo: 'a@b.co' }), info);
    expect(mail.subject).toBe('[IsharaX.ai feedback] Not good - Books');
    expect(mail.body).toBe(
      ['How is the app: Not good', 'About: Books', '', 'Pages load slowly.', '', 'Reply to: a@b.co', '', '---', 'App version: 0.1.0', 'Android: 15', 'Phone: Google Pixel 7'].join('\n'),
    );
  });

  it('writes an inquiry, and leaves out the phone details when the person says so', () => {
    const mail = buildEmail(form({ kind: 'inquiry', topic: 'content', message: 'Can I use the videos in class?', includeInfo: false }), info);
    expect(mail.subject).toBe('[IsharaX.ai inquiry] Content and signs');
    expect(mail.body).toBe(['Topic: Content and signs', '', 'Can I use the videos in class?', ''].join('\n'));
    expect(mail.body).not.toContain('Android');
  });

  it('adds nothing that identifies the person beyond what they typed', () => {
    expect(infoLines(info)).toEqual(['App version: 0.1.0', 'Android: 15', 'Phone: Google Pixel 7']);
  });
});

describe('mailtoUrl', () => {
  it('encodes the subject and body', () => {
    const url = mailtoUrl('help@example.org', { subject: 'A & B', body: 'line 1\nline 2 ?' });
    expect(url).toBe('mailto:help@example.org?subject=A%20%26%20B&body=line%201%0Aline%202%20%3F');
  });
});
