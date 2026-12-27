import { LEGAL_CONTACT_EMAIL, type LegalDocument } from '../legal/types'

// Public support page. It is the Support URL in App Store Connect, so keep it online.
// Only describe what the released app does, and keep support.es.ts in sync.
const supportEn: LegalDocument = {
  title: 'Spendro Support',
  intro: [
    `Need help or found a problem? Write to ${LEGAL_CONTACT_EMAIL}, in English or Spanish.`,
    'We will never ask for your password or your bank details. The answers to the most common questions are below.',
  ],
  sections: [
    {
      heading: 'What to include in your message',
      bullets: [
        'What you were trying to do and what happened instead. A screenshot helps, but please hide balances and card numbers.',
        'The app version, shown at the bottom of Settings in Spendro.',
        'Your iPhone model and iOS version.',
      ],
    },
    {
      heading: 'Log purchases from your bank’s text messages',
      paragraphs: [
        'Spendro does not connect to your bank and cannot read your messages. You create an automation in Apple’s Shortcuts app, and it passes the message to Spendro:',
      ],
      bullets: [
        'In Shortcuts, open Automation, tap + and choose Message.',
        'Choose your bank as the sender, or a word that its messages always include, such as its name.',
        'Choose to run it immediately, so it does not ask you every time.',
        'Add Spendro’s “Log SMS Transaction” action and pass it the message (Shortcut Input).',
      ],
    },
    {
      heading: 'Log Apple Wallet payments',
      paragraphs: [
        'This works for payments you make with your iPhone. For the physical card, use the text message automation above.',
      ],
      bullets: [
        'In Shortcuts, open Automation, tap + and choose Wallet (called Transaction in some iOS versions).',
        'Choose your cards, and choose to run it immediately.',
        'Add Spendro’s “Log Wallet Transaction” action and fill in the amount, the merchant and the card from the Shortcut Input.',
      ],
    },
    {
      heading: 'A purchase was not logged',
      paragraphs: [
        'You can always add it by hand. To find out why it happened, check these things, and write to us if it keeps happening:',
      ],
      bullets: [
        'Check that your bank sent a text message for it. Banks do not always send one.',
        'Check that the automation is on in Shortcuts and that it runs without asking.',
        'Open Spendro and check that you are signed in.',
        'In Spendro, check that “Use AI features” is on in Settings. Automatic logging needs it.',
        'Check that your iPhone had an internet connection at that moment.',
      ],
    },
    {
      heading: 'A transaction has the wrong amount, category or account',
      paragraphs: [
        'Spendro uses AI to read messages and what you dictate, and it can make mistakes. Tap the transaction and then Edit to correct it.',
      ],
    },
    {
      heading: 'Log an expense with Siri',
      paragraphs: [
        'Say “Hey Siri, log an expense in Spendro”, wait for Siri to ask, and then say what you spent. Siri only recognizes that phrase, so say it on its own first.',
      ],
    },
    {
      heading: 'Turn AI features on or off',
      paragraphs: [
        'Go to Settings in Spendro and use the “Use AI features” switch. Turning it off stops the AI chat, Siri and automatic logging. You can still add everything by hand.',
      ],
    },
    {
      heading: 'I forgot my password',
      paragraphs: [
        'On the sign in screen, tap “Forgot password?” and we will email you a code to create a new one. If you use Sign in with Apple, you do not have a Spendro password.',
      ],
    },
    {
      heading: 'Delete your account',
      paragraphs: [
        `In Spendro, go to Settings and tap “Delete account”. This deletes your account and all its data, and it cannot be undone. If you cannot open the app, write to ${LEGAL_CONTACT_EMAIL} from the email linked to your account.`,
      ],
    },
  ],
}

export default supportEn
