import { LEGAL_CONTACT_EMAIL, LEGAL_OPERATOR_NAME, type LegalDocument } from './types'

// Reviewed against the app and the Supabase edge functions on 2026-12-10 (FI-203).
// If a data flow changes (new AI provider, new analytics, new storage), update
// this file and privacy.es.ts in the same PR.
// Invoice email forwarding (Mailgun + AI on invoice PDFs) is left out on
// purpose: only the founder uses it. Add it here before it ships to users.
const privacyEn: LegalDocument = {
  title: 'Privacy Policy',
  lastUpdatedLabel: 'Last updated',
  lastUpdated: 'December 27, 2026',
  intro: [
    `Spendro is a personal finance app for iPhone and the web. It is run by ${LEGAL_OPERATOR_NAME}, an individual based in Colombia ("we", "us"), who is responsible for your personal data.`,
    'This policy explains what data we collect, why, who processes it for us and what you can do about it. We do not sell your data and we do not show ads in the app.',
  ],
  sections: [
    {
      heading: 'Data we collect',
      bullets: [
        'Account data: your email address, your name and, if you use Sign in with Apple, the identifier Apple gives us (which may be a private relay email).',
        'Financial data you enter or import: accounts, assets, liabilities, balances, transactions, categories, budgets and reminders, including CSV files you import.',
        'Text you send us to create transactions: bank SMS or Apple Wallet notifications shared through Shortcuts, and dictated text (speech is transcribed on your device, we receive only the text).',
        'Messages you write in the AI chat.',
        'AI usage records: each time you use an AI feature, we save which feature and AI model it was, how much text was processed, its estimated cost to us and the date. These records are linked to your account and do not include the text itself.',
        'Device data: a push notification token so we can send the reminders you set.',
        'Website data: the email you give us to join the waitlist, and usage data collected by the analytics tools listed below.',
      ],
    },
    {
      heading: 'How we use it',
      bullets: [
        'To run the app: store your finances, calculate balances and show your net worth.',
        'To turn SMS, notifications and dictated text into transactions, and to answer your questions in the AI chat.',
        'To send the reminders and notifications you turn on.',
        'To know how much the AI features are used and what they cost us.',
        'To keep the service secure, fix bugs and understand how the website is used.',
        'To contact you about your account or the waitlist.',
      ],
    },
    {
      heading: 'AI processing',
      paragraphs: [
        'To read SMS, notifications, dictated text and imported files, and to power the AI chat, we send the relevant text (and, for the chat, the financial data needed to answer) to OpenAI and Anthropic. They process it only to return a result to us.',
        'We do not send your name, email, user ID or any other account identifier with these requests, so the providers cannot tell which Spendro user the data belongs to. We do not remove details that are already inside the text, though: for example, a bank SMS may include the name of the person you paid, and the AI chat receives whatever you write.',
        'Under their API terms, OpenAI and Anthropic do not use data sent through their APIs to train their models, and keep it only for a limited time for abuse monitoring. AI results can be wrong, so please review transactions the app creates for you.',
      ],
    },
    {
      heading: 'Who processes your data for us',
      bullets: [
        'Supabase: database, authentication and server functions, hosted in the United States (AWS us-east-1).',
        'OpenAI and Anthropic: AI processing, as described above.',
        'Apple: Sign in with Apple and push notifications.',
        'Resend: sends our account emails (such as sign-up confirmation and password reset), so it receives your email address and the content of those emails.',
        'Vercel: hosts the website, with Vercel Analytics.',
        'On the website only: Google Tag Manager and Google Analytics, Meta Pixel and Microsoft Clarity, to measure visits and campaigns.',
      ],
      paragraphs: [
        'These providers may store data outside Colombia, mainly in the United States. By using Spendro you authorize this international transfer, which we only make to providers that protect the data under their own terms.',
      ],
    },
    {
      heading: 'Security',
      paragraphs: [
        'Data travels over encrypted connections (HTTPS) and each user can only access their own data, enforced in the database. No system is perfectly secure; if we learn of a breach that affects you, we will tell you.',
      ],
    },
    {
      heading: 'How long we keep it',
      paragraphs: [
        // NOTE: 30 days is our own target, not a Supabase setting. Keep it true.
        'We keep your data while your account is active. When you delete your account, we delete your personal and financial data within 30 days, except copies in backups, which expire on their own, and data we must keep by law.',
      ],
    },
    {
      heading: 'Deleting your account',
      paragraphs: [
        // NOTE: in-app deletion ships with FI-200; until then the email covers it.
        `You can delete your account and all its data from Settings in the app. You can also ask us by writing to ${LEGAL_CONTACT_EMAIL} from the email linked to your account.`,
      ],
    },
    {
      heading: 'Your rights',
      paragraphs: [
        `Under Colombian law (Ley 1581 de 2012) and similar laws elsewhere, you can access, update, correct and delete your data, ask what it is used for, and withdraw your consent. Write to ${LEGAL_CONTACT_EMAIL} and we will answer within the legal deadlines (10 business days for questions, 15 for requests). You can also complain to the Superintendencia de Industria y Comercio.`,
      ],
    },
    {
      heading: 'Children',
      paragraphs: [
        'Spendro is not directed to children under 13 and we do not knowingly collect their data. If you believe a child has given us data, contact us and we will delete it.',
      ],
    },
    {
      heading: 'Changes to this policy',
      paragraphs: [
        'If we make important changes, we will update the date above and tell you in the app or by email before they apply.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: [`${LEGAL_OPERATOR_NAME}, Colombia. Email: ${LEGAL_CONTACT_EMAIL}`],
    },
  ],
}

export default privacyEn
