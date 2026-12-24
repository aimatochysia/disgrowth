import { html, raw } from './lib/html.js';

function fill(template, vars) {
  return template.replaceAll(/\{\{([A-Z0-9_]+)\}\}/g, (_, key) => vars[key] ?? '');
}

function legalVars(config) {
  return {
    DATE: config.LEGAL_DATE,
    OPERATOR_LEGAL_NAME: config.OPERATOR_LEGAL_NAME,
    OPERATOR_CONTACT_EMAIL: config.OPERATOR_CONTACT_EMAIL,
    SUPPORT_EMAIL: config.SUPPORT_EMAIL,
    PRIVACY_EMAIL: config.PRIVACY_EMAIL,
    GOVERNING_LAW: config.GOVERNING_LAW,
    LOG_RETENTION_DAYS: String(config.LOG_RETENTION_DAYS),
    SESSION_DAYS: String(config.SESSION_DAYS),
    ORDER_RETENTION_YEARS: '7',
    TRANSFER_MECHANISM: config.TRANSFER_MECHANISM,
    SLA_DAYS: String(config.SLA_DAYS),
  };
}

const DOCS = {
  terms: {
    slug: 'terms',
    title: 'Terms of Service',
    body: `Last updated: {{DATE}}

**Who we are.** These Terms of Service (“Terms”) form a legally binding agreement between you and **{{OPERATOR_LEGAL_NAME}}** (“Operator”, “we”, “us”, “our”). The game is offered under the name **Disgrowth**. Contact: {{OPERATOR_CONTACT_EMAIL}}.

**What this site is.** This website (the “Store”) sells virtual items (Gold Bars) for use exclusively within Disgrowth. Gameplay takes place on Discord. All payments, billing, and applicable indirect tax collection are processed by Paddle as our authorized Merchant of Record.

**Agreement.** By logging in with Discord, clicking any consent or checkout checkbox, or completing a purchase, you agree to be bound by these Terms, the Virtual Items Policy, the Refund Policy, the Cookie Policy, and the Privacy Policy. If you do not agree to all of these policies, you must not log in to the Store or make a purchase.

**Eligibility.** You must be permitted to use Discord under Discord’s Terms of Service. You must be **at least 18 years old** (or the age of majority in your jurisdiction, if higher) to purchase from the Store. The Store is not directed at minors, and we do not knowingly accept payments from anyone under 18. By purchasing, you represent and warrant that you meet this age requirement and are legally capable of entering into a binding contract.

**Your account and character.** Purchases are attached to the Discord account you use to log in. You must log in before checking out, and you are solely responsible for maintaining the security of your Discord account and all activity under it. We reserve the right to refuse, hold, or reverse a grant if we cannot verify a payment or match it to a valid Disgrowth character.

**Not affiliated with Discord.** Neither the Store nor Disgrowth is endorsed by, sponsored by, or affiliated with Discord Inc. Discord is a trademark of Discord Inc.

**Paddle’s role.** Paddle acts as Merchant of Record for payment processing, billing, invoicing, and tax compliance. Game rules, virtual items, and in-game delivery on Discord are solely the Operator’s responsibility.

**License, not ownership.** Gold Bars, Bonds, Credits, and all other in-game value are **limited, revocable, non-exclusive, non-transferable licenses** as further described in the Virtual Items Policy. You acquire no ownership or property interest in any virtual items. They have no monetary or cash value and may not be sold, traded, transferred, or escrowed for real money or anything of value outside the game. We reserve the right to modify, rebalance, reset, or remove virtual items at any time as reasonably necessary to operate, update, maintain, or shut down the game.

**Credits.** Credits are earned and spent solely within the simulation. Credits cannot be purchased on the Store and are not sold for real money.

**Gold Bars.** The Store sells Gold Bars in fixed packs ($10, $25, $50, $100). Bonds are not sold directly as a pack. Your in-game rank reflects lifetime Gold Bars purchased and is not sold separately.

**First Gold Bar purchase bonus.** Your first successful Gold Bar purchase on a Discord account also delivers a one-time promotional bonus of **matching Bonds equal to the number of Gold Bars listed for that pack**. Subsequent purchases grant only the listed Gold Bars. Bonus Bonds do not add to your Gold Bars balance and do not count toward lifetime Gold Bars purchased. If that first purchase is refunded in full, eligibility for the matching Bonds bonus may be restored (or reset by Support at our discretion upon request).

**Acceptable use.** You agree not to attack, disrupt, or attempt to compromise the Store; scrape or access the Store at abusive rates; exploit bugs, pricing errors, or webhooks; falsify your Discord identity; engage in fraud or money laundering; initiate abusive or bad-faith chargebacks; or use the Store or game for any unlawful purpose. We may immediately suspend or terminate your Store access and request that your linked character be suspended in Discord without refund or liability if you violate these Terms.

**Availability and no guaranteed outcome.** The Store and Disgrowth may experience downtime, interruptions, or permanent discontinuation. A purchase grants a license to virtual items for entertainment within the game; it does not guarantee uptime, uninterrupted access, future availability, specific gameplay or economic outcomes, or any particular rank.

**Changes to the Store and Terms.** We may modify the catalog, adjust pricing for future purchases, or update these Terms at any time. Material changes will be posted on this site and/or announced in Discord. Your continued use of the Store after notice constitutes acceptance of the updated Terms for subsequent purchases. We will not silently convert Credits into a paid product.

**Disclaimer of warranties.** TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE STORE, DISGROWTH, AND ALL VIRTUAL ITEMS ARE PROVIDED “AS IS” AND “AS AVAILABLE”, WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT. DISGROWTH IS A SIMULATION FOR ENTERTAINMENT PURPOSES ONLY. NO IN-GAME VALUES, METRICS, OR OUTCOMES CONSTITUTE FINANCIAL, INVESTMENT, TAX, OR LEGAL ADVICE.

**Limitation of liability.** TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL THE OPERATOR BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, DATA, OR GOODWILL. THE OPERATOR’S TOTAL AGGREGATE LIABILITY ARISING OUT OF OR RELATING TO THE STORE, THESE TERMS, OR ANY VIRTUAL ITEMS IN ANY TWELVE (12) MONTH PERIOD SHALL NOT EXCEED THE AMOUNT YOU ACTUALLY PAID FOR THE SPECIFIC PURCHASE GIVING RISE TO THE CLAIM (OR USD $50, IF HIGHER, WHERE MANDATORY CONSUMER PROTECTION RIGHTS APPLY AND CANNOT BE WAIVED). SOME JURISDICTIONS DO NOT ALLOW CERTAIN LIMITATIONS OR EXCLUSIONS OF LIABILITY, SO SOME OF THE ABOVE MAY NOT APPLY TO YOU.

**Indemnification.** To the fullest extent permitted by law, you agree to indemnify, defend, and hold harmless the Operator from and against any claims, damages, losses, liabilities, costs, and expenses (including reasonable legal fees) arising out of or related to your breach of these Terms, your misuse of the Store or virtual items, or your violation of any applicable law or third-party right.

**Force majeure.** We shall not be liable for any delay or failure to perform resulting from causes outside our reasonable control, including acts of God, internet or Discord outages, third-party platform or payment processor disruptions, cyberattacks, or governmental actions.

**Severability and no waiver.** If any provision of these Terms is held to be invalid, illegal, or unenforceable by a court of competent jurisdiction, the remaining provisions shall remain in full force and effect. Our failure to enforce any right or provision of these Terms shall not be deemed a waiver of such right or provision.

**Governing law.** These Terms and any disputes arising out of or related to them are governed by: {{GOVERNING_LAW}}, without regard to conflict-of-law principles, except where mandatory consumer protection laws of your country of residence apply.

**Contact.** {{OPERATOR_CONTACT_EMAIL}} / {{SUPPORT_EMAIL}}.

**Entire agreement.** These Terms, together with the other policies published on this legal page, constitute the entire agreement between you and the Operator regarding the Store and supersede all prior agreements or understandings. Discord’s terms govern your use of Discord, and Paddle’s terms govern payment processing.`,
  },

  privacy: {
    slug: 'privacy',
    title: 'Privacy Policy',
    body: `Last updated: {{DATE}}

**Data controller.** {{OPERATOR_LEGAL_NAME}}. Privacy contact: {{PRIVACY_EMAIL}}. We do not publish a street address or country on this site.

**What this policy covers.** This Privacy Policy explains how we collect, use, store, and protect information in connection with this Store and how we link purchases to your Disgrowth character. It does **not** replace Discord’s Privacy Policy or Paddle’s Privacy Policy, which govern those services independently.

**Data we collect**

1. **Discord profile (OAuth identify + email).** Your Discord user ID, username, display name, avatar hash, and email address (when provided by Discord, used solely to prefill Paddle Checkout and link your order).
2. **Session data.** An encrypted session cookie used to keep you authenticated on the Store.
3. **Game account fields.** Your Credits, Bonds, and Gold Bars balances, read in order to display your account status and apply purchased grants.
4. **Payment and consent records (via Paddle webhooks and checkout).** Event type, order and variant IDs, the Discord ID and pack selected at checkout, payment status, timestamps, and records of your checkout acknowledgments (such as age confirmation, Terms acceptance, and EU/UK immediate delivery consent). Paddle collects your payment card, billing address, and email as Merchant of Record; we never see your full card number. Stored webhook payloads are redacted (email, card last four digits, and IP address are stripped).
5. **Server and security logs.** IP address, browser details, requested URL, timestamp, and error codes, collected for security, abuse prevention, and debugging. These are retained for {{LOG_RETENTION_DAYS}} days unless required longer to investigate fraud, chargebacks, or security incidents.

**How we use your data.** We use this information strictly to operate the Store, authenticate you, deliver virtual items, prevent fraud and abuse, maintain evidence of legal consent and transactions, fulfill accounting and tax obligations with our Merchant of Record, and respond to support requests.

**Legal bases (where GDPR, UK GDPR, or similar laws apply).** Contract performance (delivering items you purchased), legitimate interests (security, fraud prevention, defending legal claims, and maintaining Store integrity), consent (only if non-essential cookies are ever introduced; our session cookie is strictly necessary), and legal obligation (complying with lawful tax, accounting, or regulatory requests).

**Sharing of data.** We share personal data only as necessary with Paddle (payment processing and Merchant of Record compliance), our hosting and database providers (processing solely on our instructions), and Discord (for OAuth authentication). We may also disclose information if required by law, subpoena, or to protect our legal rights. We do not sell your personal information.

**International transfers.** Our hosting infrastructure and service providers may be located outside your country of residence. {{TRANSFER_MECHANISM}}.

**Retention.** Session cookies expire after {{SESSION_DAYS}} days of inactivity. Order and consent records are retained for the lifetime of the game plus {{ORDER_RETENTION_YEARS}} years for accounting, tax, and dispute-resolution purposes. Game character records are retained until you request deletion **and** we are able to fulfill the request without violating legal holds or accounting obligations.

**Your rights.** Depending on your jurisdiction, you may have the right to access, correct, delete, restrict, or port your personal data, object to processing, withdraw consent (where applicable), and lodge a complaint with a data protection supervisory authority. To exercise these rights, email {{PRIVACY_EMAIL}}. We may need to verify your Discord identity before processing your request.

**Children.** Store purchases are strictly for individuals aged 18 and older (or the age of majority in your jurisdiction). We do not knowingly collect payment or Store data from children. If you believe a minor has provided personal data to us, please contact {{PRIVACY_EMAIL}} immediately so we can remove it.

**California privacy rights.** We do not sell or share personal information (as those terms are defined under the CCPA/CPRA) for cross-context behavioral advertising. This version of the Store does not use advertising pixels.

**Security.** We implement reasonable technical and organizational measures, including HTTPS encryption, signed payment webhooks, and restricted database credentials. However, no method of electronic transmission or storage is 100% secure, and we cannot guarantee absolute security.

**Changes.** We may update this Privacy Policy from time to time and will update the “Last updated” date at the top of this policy.`,
  },

  refunds: {
    slug: 'refunds',
    title: 'Refund Policy',
    body: `Last updated: {{DATE}}

All payments are charged and processed by **Paddle** as our Merchant of Record. Chargebacks and payment disputes are handled through Paddle; however, contacting us directly first is usually the fastest way to resolve an issue.

**Gold Bars — two-hour unused window.** You may request a refund for a Gold Bar pack if **both** of the following conditions are met:

1. You submit your refund request within **two (2) hours** of completing the purchase; and
2. The Gold Bars from that purchase remain unused in your Gold Bars wallet and have not been converted to Bonds or otherwise spent.

If more than two (2) hours have elapsed, or if any portion of the Gold Bars from that purchase has been converted or spent, we cannot grant a discretionary refund. A pack is treated as used if your current Gold Bars balance is below the amount actually granted for that purchase (counting listed Gold Bars only, not a first-purchase Bonds bonus). Wallet balances floor at zero — a reversal will not place an account into negative Gold Bars or Bonds.

**First-purchase Bonds bonus.** If we refund the purchase that triggered your first-purchase matching Bonds bonus, that Discord account may become eligible to receive the bonus again on a later purchase. Refunding any subsequent purchase does not restore the bonus.

**EU/UK consumer cooling-off rights.** Under applicable EU and UK consumer protection laws, buyers normally have a 14-day statutory right to withdraw from online purchases. However, this right is waived for digital content that is not supplied on a tangible medium **if** you expressly request immediate delivery before the 14-day period expires and acknowledge that you lose your right to withdraw once delivery begins. Our checkout presents a separate, unchecked-by-default checkbox to collect this explicit consent before payment. Where mandatory applicable law nonetheless requires a refund, we will comply and reverse any corresponding virtual items in accordance with this policy.

**Chargebacks and payment disputes.** Initiating a chargeback or payment dispute after receiving virtual items (especially without contacting support first) may result in immediate suspension of your Store access and in-game perks while we dispute the claim with the Merchant of Record using our delivery and consent logs.

**How to request a refund.** Email {{SUPPORT_EMAIL}} with your Paddle order email or order ID and sufficient information for us to verify your Discord account. We aim to respond within {{SLA_DAYS}} business days.

**Paddle buyer terms.** Paddle’s buyer terms and refund policies also apply to your payment contract as Merchant of Record.`,
  },

  cookies: {
    slug: 'cookies',
    title: 'Cookie Policy',
    body: `Last updated: {{DATE}}

**Strictly necessary cookies.** After you log in with Discord, we set an encrypted **session cookie** (httpOnly, Secure, SameSite=Lax) to authenticate your session. This cookie is strictly necessary for the Store to function and is not used for advertising or tracking.

**OAuth state cookie.** We use a short-lived state cookie to prevent cross-site request forgery (CSRF) attacks during Discord login.

**Age check preference.** When you answer the age gate on the Store, a cookie and local storage entry remember your response for one year so you are not prompted on every visit.

**Paddle checkout.** Opening checkout may load Paddle scripts and display a payment overlay on this site. Paddle may set cookies on **its own** domain to process payments and prevent fraud. Please refer to Paddle’s privacy and cookie policies for details.

**Analytics and advertising.** This version of the Store does not use analytics cookies or third-party advertising pixels.

**How to control cookies.** You can log out at any time to clear your session cookie, or block/delete cookies through your browser settings (please note that blocking strictly necessary cookies will prevent you from staying logged in or completing checkout).`,
  },

  'virtual-items': {
    slug: 'virtual-items',
    title: 'Virtual Items Policy',
    body: `Last updated: {{DATE}}

**License, not property.** Gold Bars, Bonds, Credits, and any other in-game value are **limited, revocable, non-exclusive, non-transferable licenses** to access and use features within Disgrowth. They are **not** legal tender, money, e-money, deposits, securities, commodities, stored-value cards, or crypto-assets. They have no monetary value outside the game and cannot be redeemed with us for cash.

**Credits.** Credits are earned and spent solely inside the simulation. They are **not sold** on the Store.

**Bonds.** Bonds are earned and spent in Discord and are not sold directly on the Store. Your first successful Gold Bar purchase on a Discord account grants a one-time promotional bonus of **Bonds equal to the number of Gold Bars in that pack**. In Discord, Gold Bars may be converted **to** Bonds at a 1:1 ratio. This conversion is strictly one-way: Bonds can never be converted into Gold Bars, and neither Bonds nor Gold Bars can ever be converted into Credits.

**Gold Bars.** Gold Bars are the premium virtual currency licensed via this Store. Certain in-game items can only be acquired using Gold Bars. Purchasing Gold Bars does not purchase Credits, and any first-purchase bonus is delivered in Bonds rather than extra Gold Bars.

**No secondary market or real-money trading.** You may not sell, buy, trade, auction, gift for payment, or transfer Discord accounts, Gold Bars, or Bonds for real money or real-world value. We reserve the right to revoke, reclaim, or suspend any accounts or virtual items obtained through unauthorized transactions.

**Modifications, rebalancing, and shutdown.** We reserve the right to rebalance game mechanics and virtual item values, wipe or reset wallets, or temporarily or permanently shut down Disgrowth at any time. If we permanently shut down the game, we have no obligation to refund or cash out unused virtual items, though we may offer goodwill compensation at our sole discretion.

**Bugs, errors, and exploits.** Any virtual items obtained through bugs, glitches, pricing errors, webhook exploits, or unauthorized activity may be removed or reversed without compensation.

**Taxes.** You are responsible for any applicable taxes on your side, except where Paddle collects and remits them as Merchant of Record.`,
  },
};

const LEGAL_INDEX = [
  DOCS.terms,
  DOCS.privacy,
  DOCS.refunds,
  DOCS.cookies,
  DOCS['virtual-items'],
];

export function getLegalDoc(slug, config) {
  const doc = DOCS[slug];
  if (!doc) return null;
  const vars = legalVars(config);
  return {
    ...doc,
    html: renderLegalBody(fill(doc.body, vars)),
  };
}

function renderLegalBody(text) {
  const blocks = text.trim().split(/\n\n+/);
  const parts = blocks.map((block) => {
    const lines = block.split('\n');
    if (/^\d+\.\s/.test(lines[0]) || lines.every((l) => /^\d+\.\s/.test(l) || l.startsWith(' '))) {
      const items = lines.filter(Boolean).map((line) => {
        const cleaned = line.replace(/^\d+\.\s*/, '');
        return `<li>${inline(cleaned)}</li>`;
      });
      return `<ol>${items.join('')}</ol>`;
    }
    const htmlBlock = lines.map((line) => inline(line)).join('<br />');
    if (block.startsWith('Last updated:')) {
      return `<p class="legal-updated">${htmlBlock}</p>`;
    }
    return `<p>${htmlBlock}</p>`;
  });
  return raw(parts.join(''));
}

function inline(line) {
  let s = line
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  s = s.replaceAll(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  return s;
}

export function legalToc() {
  return LEGAL_INDEX.map((d) => html`
    <a href="/legal#${d.slug}">${d.title}</a>
  `);
}

export function legalBookPage(config) {
  return LEGAL_INDEX.map((doc) => {
    const full = getLegalDoc(doc.slug, config);
    return html`
      <section class="legal-chapter" id="${doc.slug}">
        <h2>${doc.title}</h2>
        <div class="legal-body">
          ${full.html}
        </div>
      </section>
    `;
  });
}