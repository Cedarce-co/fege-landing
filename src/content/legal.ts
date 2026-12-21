/**
 * Privacy Policy and Terms of Use for fege.africa and the Fege apps.
 * Plain-language drafts. Have a lawyer review before the public launch,
 * and update `updated` whenever the text changes.
 */

export type LegalSection = {
  title: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
};

export type LegalDoc = {
  headline: string;
  subhead: string;
  updated: string;
  intro: readonly string[];
  sections: readonly LegalSection[];
};

export const privacy: LegalDoc = {
  headline: "Privacy Policy",
  subhead: "What we collect, why we collect it, and the choices you have.",
  updated: "21 December 2026",
  intro: [
    "Fege is a product of Cedarce Technologies, Lekki, Lagos, Nigeria (\"Fege\", \"we\", \"us\"). This policy explains how we handle personal data when you use the Fege website at fege.africa, the Fege Seller App for Android and iOS, and the contract pages buyers open from a seller.",
    "We follow the Nigeria Data Protection Act 2023. We collect only what we need to run safe transactions, and we never sell your personal data.",
  ],
  sections: [
    {
      title: "Information we collect",
      paragraphs: ["From sellers who use the Fege Seller App:"],
      bullets: [
        "Account details: your name, business name, phone number, email address and password, or your Google account details if you choose Sign in with Google.",
        "Identity details used to verify you, such as your NIN or BVN, checked through a licensed verification provider.",
        "Payout details: the bank account you want paid into. The account name must match your verified name.",
        "Business details: logo, description, category, pickup location, policies and operating hours.",
        "Contracts you create: the goods, prices, photos, delivery terms and your buyer's name. A buyer phone is optional when you create the contract.",
        "Your device location, only when you allow it, to set your business or pickup address.",
      ],
    },
    {
      title: "Information from buyers",
      paragraphs: [
        "When a buyer opens a contract page and pays, we collect their name, phone number, optional email address, delivery address and, if they allow it, a map location. Card and bank payments are handled by our licensed payment partners. Fege does not store full card numbers.",
      ],
    },
    {
      title: "Information collected automatically",
      bullets: [
        "Transaction records: every step of a contract, with time stamps, delivery proof, photos and messages, kept as evidence.",
        "Device and usage information: device type, operating system, app version, IP address, and crash and error reports.",
        "Cookies on fege.africa that the site needs to work. We ask before using any cookies that are not essential.",
      ],
    },
    {
      title: "Sign in with Google",
      paragraphs: [
        "If you choose Sign in with Google, Google shares your name, email address and profile picture with us. We use them only to create your Fege account and sign you in. We do not ask for access to your Gmail, contacts, Drive or any other Google data.",
        "Our use of information received from Google APIs follows the Google API Services User Data Policy, including its Limited Use requirements. We do not sell Google user data, use it for advertising, or share it with anyone except as needed to run Fege or as the law requires.",
        "You can remove Fege's access at any time in your Google Account under Security, then Third-party apps and services.",
      ],
    },
    {
      title: "Maps and location",
      paragraphs: [
        "Fege uses Google Maps and Google Places to show maps, suggest addresses and check the distance between a seller and a buyer. When you search for an address or place a pin, the search text and location are sent to Google to return results. Google's own privacy policy applies to that data.",
        "Location access is always optional. If you turn it off, you can type your address instead.",
      ],
    },
    {
      title: "How we use information",
      bullets: [
        "To create and run your account and verify who you are.",
        "To create, deliver and track contracts, hold payments with our partners, and pay sellers.",
        "To send transaction messages by WhatsApp, SMS, email and push notification.",
        "To prevent fraud and scams, score transaction risk, and keep Fege safe.",
        "To review disputes using the contract, delivery proof and messages.",
        "To provide support and improve the app and website.",
        "To meet our legal, tax and regulatory duties.",
      ],
    },
    {
      title: "Our legal basis",
      paragraphs: [
        "We process personal data to perform our contract with you, to meet legal obligations such as identity checks and record keeping, for our legitimate interest in preventing fraud and keeping transactions safe, and with your consent where we ask for it, such as location access and optional messages. You can withdraw consent at any time.",
      ],
    },
    {
      title: "Who we share information with",
      paragraphs: ["We share only what each party needs:"],
      bullets: [
        "The other side of your transaction. Buyers see the seller's business name and trust details. Sellers see the buyer's name and contact. Exact addresses go only to whoever handles the delivery.",
        "Licensed partners who hold and move funds, process payments and verify identity.",
        "Service providers who help us run Fege, such as hosting, maps, messaging, delivery partners and crash reporting. They may use the data only to provide their service to us.",
        "Regulators, law enforcement or courts, when the law requires it or to protect people from fraud.",
      ],
    },
    {
      title: "How long we keep information",
      paragraphs: [
        "We keep account data while your account is open. We keep transaction records, identity checks and evidence for as long as Nigerian law requires for financial records, usually at least five years, so that disputes and fraud can be investigated. After that we delete the data or make it anonymous.",
      ],
    },
    {
      title: "How we protect information",
      paragraphs: [
        "We use encryption in transit, access controls and activity logs, and we limit staff access to what each job needs. No system is perfectly secure, so if a breach affects your personal data, we will tell you and the Nigeria Data Protection Commission as the law requires.",
      ],
    },
    {
      title: "Your rights",
      paragraphs: [
        "You can ask to see, correct, download or delete your personal data, or object to or limit how we use it. Some records must be kept by law even after you close your account. To make a request, email support@fege.africa. We reply within 30 days. If you are not happy with our answer, you can complain to the Nigeria Data Protection Commission.",
      ],
    },
    {
      title: "Deleting your account",
      paragraphs: [
        "You can ask us to delete your account from the app or by emailing support@fege.africa from the email address on your account. We delete or anonymise your data, except records we must keep by law or for an open transaction or dispute.",
      ],
    },
    {
      title: "Children",
      paragraphs: [
        "Fege is for people aged 18 and over. We do not knowingly collect data from children. If you believe a child has used Fege, contact us and we will remove their data.",
      ],
    },
    {
      title: "International transfers",
      paragraphs: [
        "Some of our service providers store data outside Nigeria. When that happens, we use providers with adequate protection, as the Nigeria Data Protection Act requires.",
      ],
    },
    {
      title: "Changes to this policy",
      paragraphs: [
        "We may update this policy. We will change the date at the top and, for important changes, tell you in the app or by email before they take effect.",
      ],
    },
    {
      title: "Contact us",
      paragraphs: [
        "Cedarce Technologies, Lekki, Lagos, Nigeria. Email support@fege.africa.",
      ],
    },
  ],
};

export const terms: LegalDoc = {
  headline: "Terms of Use",
  subhead: "The rules for using Fege, for sellers and for buyers.",
  updated: "21 December 2026",
  intro: [
    "These terms are an agreement between you and Cedarce Technologies, Lekki, Lagos, Nigeria (\"Fege\", \"we\", \"us\"). They apply to the Fege website at fege.africa, the Fege Seller App and every contract page. By creating an account, opening a contract page to pay, or using Fege in any other way, you accept these terms and our Privacy Policy.",
  ],
  sections: [
    {
      title: "What Fege is",
      paragraphs: [
        "Fege is a transaction contract solution, not an invoice and not just escrow. A seller creates a contract that sets out the goods, the price and the delivery terms, then shares the official Fege contract page in the chat they are already in. When the buyer opens that contract page, adds their phone, accepts and pays, the money is held by our licensed partner until the buyer confirms the goods or the check window ends with no problem reported. Then the money is released to the seller.",
        "Fege is not a bank and is not the buyer or seller of any goods. The sale is between the buyer and the seller. Fege provides the contract, the payment hold, tracking, evidence and dispute review.",
      ],
    },
    {
      title: "Who can use Fege",
      bullets: [
        "You must be 18 or older and able to enter a binding contract.",
        "Sellers must create an account, give true information and pass identity verification.",
        "You may have only one seller account unless we agree otherwise, and you must keep your login details safe. You are responsible for activity on your account.",
      ],
    },
    {
      title: "Seller responsibilities",
      bullets: [
        "Describe goods honestly, with real photos, the correct condition, price and delivery terms.",
        "Send only goods that match the contract, and update progress truthfully.",
        "Follow the law, including consumer protection and tax rules, and hold any licences your business needs.",
        "Do not ask buyers to pay outside Fege for a contract sent through Fege.",
        "Transaction limits and payout timings may apply, especially for new accounts, and may change as your history grows.",
      ],
    },
    {
      title: "Buyer responsibilities",
      bullets: [
        "Review the contract before you accept and pay.",
        "Give a correct phone number and delivery address.",
        "Check the goods when they arrive and confirm, or report a problem before the check window ends. If you do neither, the money is released to the seller when the window ends.",
      ],
    },
    {
      title: "Payments, holds and payouts",
      paragraphs: [
        "Payments are processed and held by licensed partners, not in Fege's own operating accounts. Fege never uses customer money for its own purposes. Payouts go only to the seller's verified bank account. We may delay or hold a payment if we suspect fraud, if a dispute is open, or if the law or our partners require it.",
      ],
    },
    {
      title: "Fees",
      paragraphs: [
        "Fees are shown on the Pricing page and on each contract before anyone pays. We may change our fees. Changes apply only to contracts created after the change takes effect.",
      ],
    },
    {
      title: "Disputes",
      paragraphs: [
        "If something is wrong, the buyer reports it before the check window ends and the money stays held. Our team reviews the evidence: the contract terms, delivery proof, tracking, photos and messages. Both sides may be asked for more information. We then decide whether the money goes to the seller, back to the buyer, or is split. Our decision on the held money is final within Fege, but it does not stop either side from using their legal rights.",
      ],
    },
    {
      title: "Prohibited use",
      paragraphs: ["You may not use Fege to:"],
      bullets: [
        "Sell illegal, stolen, counterfeit or dangerous goods, or anything our partners do not allow.",
        "Commit fraud, launder money, or pretend to be someone else.",
        "Send spam, or contact buyers who did not agree to be contacted.",
        "Copy, reverse engineer, overload or interfere with Fege, or use it to harm others.",
        "Create fake messages or pages that look like Fege. Official Fege pages are on fege.africa only.",
      ],
    },
    {
      title: "Suspension and closing accounts",
      paragraphs: [
        "We may limit, suspend or close an account that breaks these terms, puts others at risk, or when the law or our partners require it. Money held for an open transaction is handled under the dispute process and the law. You may close your account at any time once you have no open transactions.",
      ],
    },
    {
      title: "Intellectual property",
      paragraphs: [
        "Fege, its name, logo, app and website belong to Cedarce Technologies. You keep ownership of the content you upload, such as product photos, and you allow us to use it to run your contracts and show them to your buyers.",
      ],
    },
    {
      title: "Third-party services",
      paragraphs: [
        "Fege works with services run by others, such as payment partners, Google Sign-In, Google Maps, WhatsApp, SMS providers and couriers. Their own terms also apply when you use them, and we are not responsible for their services.",
      ],
    },
    {
      title: "Limits on our liability",
      paragraphs: [
        "We provide Fege with care, but we cannot promise it will always be available or free of errors. As far as the law allows, we are not responsible for indirect or consequential losses, or for the quality, safety or legality of goods sold between buyers and sellers. Our total liability to you for any claim is limited to the fees you paid Fege in the three months before the claim. Nothing in these terms limits rights you have under Nigerian consumer protection law.",
      ],
    },
    {
      title: "Changes to these terms",
      paragraphs: [
        "We may update these terms. We will change the date at the top and, for important changes, tell you in the app or by email before they take effect. If you keep using Fege after that, you accept the new terms.",
      ],
    },
    {
      title: "Governing law",
      paragraphs: [
        "These terms are governed by the laws of the Federal Republic of Nigeria. Any dispute that we cannot settle together will be resolved by the courts in Lagos State.",
      ],
    },
    {
      title: "Contact us",
      paragraphs: [
        "Cedarce Technologies, Lekki, Lagos, Nigeria. Email support@fege.africa.",
      ],
    },
  ],
};
