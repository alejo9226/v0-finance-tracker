// Redirect map for /go/<slug> short links used in 1:1 outreach (LinkedIn, WhatsApp).
// Keeps the shared URL on the spendro.io domain (trust) instead of a long UTM query string
// or a third-party shortener. Add a new entry here for each new weekly batch/campaign.
export const SHORT_LINKS: Record<string, string> = {
  'frio-w1':
    'https://spendro.io/es?utm_source=linkedin&utm_medium=personal_outreach&utm_campaign=discovery_loi&utm_content=linkedin-frio-w1',
  '1st-w1':
    'https://spendro.io/es?utm_source=linkedin&utm_medium=personal_outreach&utm_campaign=discovery_loi&utm_content=linkedin-1stdeg-w1',
  '2nd-w1':
    'https://spendro.io/es?utm_source=linkedin&utm_medium=personal_outreach&utm_campaign=discovery_loi&utm_content=linkedin-2nddeg-w1',
  '2nd-w2':
    'https://spendro.io/es?utm_source=linkedin&utm_medium=personal_outreach&utm_campaign=discovery_loi&utm_content=linkedin-2nddeg-w2',
}
