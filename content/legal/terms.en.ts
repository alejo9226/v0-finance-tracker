import { LEGAL_CONTACT_EMAIL, LEGAL_OPERATOR_NAME, type LegalDocument } from './types'

// Terms of Use (FI-203). Keep terms.es.ts in sync.
const termsEn: LegalDocument = {
  title: 'Terms of Use',
  lastUpdatedLabel: 'Last updated',
  lastUpdated: 'December 10, 2026', // CHECK: set to the publish date
  intro: [
    `These terms govern your use of Spendro, the iPhone app and website run by ${LEGAL_OPERATOR_NAME}, an individual based in Colombia ("we", "us"). By creating an account or using Spendro you agree to them. If you don't agree, please don't use it.`,
  ],
  sections: [
    {
      heading: 'Your account',
      bullets: [
        'You must be at least 13 years old. If you are under 18, you need permission from a parent or guardian.',
        'Keep your login safe. You are responsible for what happens in your account.',
        'Give us accurate information and keep your email up to date.',
      ],
    },
    {
      heading: 'What Spendro is, and is not',
      paragraphs: [
        'Spendro helps you track your money: accounts, transactions, budgets, net worth and reminders. It is a tool for your own records.',
        'Spendro is not a bank, does not move money and does not give financial, tax or investment advice. Decisions you make with the information in the app are your own.',
      ],
    },
    {
      heading: 'AI features',
      paragraphs: [
        'Some features use AI to read bank messages, dictated text and imported files, and to answer questions in the chat. AI can make mistakes: check the transactions it creates and do not rely on its answers as professional advice. How this data is handled is explained in our Privacy Policy.',
      ],
    },
    {
      heading: 'Your data',
      paragraphs: [
        'Your financial data is yours. You give us permission to store and process it only to run Spendro for you, as described in the Privacy Policy. You can delete it at any time by deleting your account or writing to us.',
      ],
    },
    {
      heading: 'Acceptable use',
      bullets: [
        'Do not use Spendro for anything illegal, or to store data about other people without the right to do so.',
        'Do not try to access other users’ data, break our security, overload the service or reverse engineer it.',
        'Do not resell or copy the service.',
      ],
    },
    {
      heading: 'Paid plans',
      paragraphs: [
        // CHECK: confirm how paid plans are sold (App Store in-app purchase vs. web) before launch.
        'Some features may require a paid plan. Prices and what each plan includes are shown before you buy. Purchases made through the App Store are billed and can be cancelled or refunded by Apple, under Apple’s terms.',
      ],
    },
    {
      heading: 'Availability and changes',
      paragraphs: [
        'Spendro is a young product built by one person. We work to keep it running and your data safe, but we cannot promise it will always be available or free of errors. We may change, add or remove features. If we ever shut Spendro down, we will give you notice and a way to export your data.',
      ],
    },
    {
      heading: 'Ending your use',
      paragraphs: [
        'You can stop using Spendro and delete your account at any time. We may suspend or close accounts that break these terms, telling you why when we can.',
      ],
    },
    {
      heading: 'Disclaimer and liability',
      paragraphs: [
        'Spendro is provided "as is". To the extent the law allows, we are not liable for indirect losses, lost profits or decisions made based on data in the app, and our total liability is limited to what you paid us in the 12 months before the claim. Nothing in these terms limits rights you have as a consumer under Colombian law (Ley 1480 de 2011) or the law of your country.',
      ],
    },
    {
      heading: 'Apple',
      paragraphs: [
        'These terms are between you and us, not Apple. Apple is not responsible for Spendro or its content, has no obligation to provide support for it, and is not responsible for any claims about it. Apple and its subsidiaries are third-party beneficiaries of these terms and may enforce them against you.',
      ],
    },
    {
      heading: 'Law and disputes',
      paragraphs: [
        'These terms are governed by the laws of Colombia. If we have a problem, please write to us first so we can try to solve it. If we can’t, the competent courts of Colombia will decide, without affecting any right you have to go to the courts of your own country.',
      ],
    },
    {
      heading: 'Changes to these terms',
      paragraphs: [
        'If we make important changes, we will update the date above and tell you in the app or by email before they apply. If you keep using Spendro after that, you accept the new terms.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: [`${LEGAL_OPERATOR_NAME}, Colombia. Email: ${LEGAL_CONTACT_EMAIL}`],
    },
  ],
}

export default termsEn
