import { LEGAL_CONTACT_EMAIL, LEGAL_OPERATOR_NAME, type LegalDocument } from './types'

// Reviewed against the app and the Supabase edge functions on 2026-12-10 (FI-203).
// If a data flow changes (new AI provider, new analytics, new storage), update
// this file and privacy.es.ts in the same PR.
const privacyEn: LegalDocument = {
  title: 'Privacy Policy',
  lastUpdatedLabel: 'Last updated',
  lastUpdated: 'December 10, 2026', // CHECK: set to the publish date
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
        'Text you send us to create transactions: bank SMS or Apple Wallet notifications shared through Shortcuts, dictated text (speech is transcribed on your device, we receive only the text) and invoice emails you forward to your Spendro address, including PDF attachments.',
        'Messages you write in the AI chat.',
        'Device data: a push notification token so we can send the reminders you set.',
        'Website data: the email you give us to join the waitlist, and usage data collected by the analytics tools listed below.',
      ],
    },
    {
      heading: 'How we use it',
      bullets: [
        'To run the app: store your finances, calculate balances and show your net worth.',
        'To turn SMS, notifications, dictated text and invoices into transactions, and to answer your questions in the AI chat.',
        'To send the reminders and notifications you turn on.',
        'To keep the service secure, fix bugs and understand how the website is used.',
        'To contact you about your account or the waitlist.',
      ],
    },
    {
      heading: 'AI processing',
      paragraphs: [
        'To read SMS, notifications, dictated text, invoices and imported files, and to power the AI chat, we send the relevant text (and, for the chat, the financial data needed to answer) to OpenAI and Anthropic. They process it only to return a result to us.',
        'We do not send your name, email, user ID or any other account identifier with these requests, so the providers cannot tell which Spendro user the data belongs to. We do not remove details that are already inside the text, though: for example, an invoice may show your name or ID number, and the AI chat receives whatever you write.',
        'Under their API terms, OpenAI and Anthropic do not use data sent through their APIs to train their models, and keep it only for a limited time for abuse monitoring. AI results can be wrong, so please review transactions the app creates for you.',
      ],
    },
    {
      heading: 'Who processes your data for us',
      bullets: [
        'Supabase: database, authentication and server functions, hosted in the United States (AWS us-east-1).',
        'OpenAI and Anthropic: AI processing, as described above.',
        'Mailgun: receives the invoice emails you forward to Spendro.',
        'Apple: Sign in with Apple and push notifications.',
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
        // CHECK: confirm the deletion window and the backup retention of the Supabase plan.
        'We keep your data while your account is active. When you delete your account, we delete your personal and financial data within 30 days, except copies in backups, which expire on their own, and data we must keep by law.',
      ],
    },
    {
      heading: 'Deleting your account',
      paragraphs: [
        // CHECK: in-app deletion is being built (FI-200); confirm the menu path.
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
