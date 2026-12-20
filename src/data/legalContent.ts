/**
 * Privacy Policy and Terms of Service for the Cikka app and website.
 * Written from what the app and backend actually do (data collected, partners, retention, deletion).
 * If the product changes (new data, new partner, new feature), update this file and LAST_UPDATED.
 */
export const LAST_UPDATED = "20 December 2026";
export const COMPANY = "Sorvantis Platforms Pvt Ltd";
export const SUPPORT_EMAIL = "support@cikka.club";

export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "ul"; items: string[] };

export type LegalSection = { id: string; title: string; blocks: LegalBlock[] };

const p = (text: string): LegalBlock => ({ type: "p", text });
const h = (text: string): LegalBlock => ({ type: "h", text });
const ul = (...items: string[]): LegalBlock => ({ type: "ul", items });

/* ───────────────────────────── PRIVACY POLICY ───────────────────────────── */

export const PRIVACY_INTRO =
  `This Privacy Policy explains how ${COMPANY} ("Cikka", "we", "our", "us") collects, uses, stores, shares and protects your personal data when you use the Cikka mobile application and the cikka.club website (together, the "Platform"), including Cikka Pay, Cikka Mall and the Rewards Store. It also explains the choices and rights you have over your data. Please read it carefully. By creating an account or using the Platform you confirm that you have read this Policy and consent to the processing of your personal data as described in it.`;

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "scope",
    title: "1. Scope of this Policy",
    blocks: [
      p("This Policy applies to everyone who visits our website, downloads or uses the Cikka app, creates an account, makes a payment or order, redeems rewards, or contacts our support team."),
      p("It does not apply to third-party websites, apps or services that you may open from within the Platform, such as a biller's website, a brand's voucher page or a courier's tracking page. Those are governed by their own privacy policies and we encourage you to read them."),
      p(`For the purposes of the Digital Personal Data Protection Act, 2023 ("DPDP Act") and other applicable Indian law, ${COMPANY} is the data fiduciary for the personal data you give us through the Platform.`),
    ],
  },
  {
    id: "data-we-collect",
    title: "2. Personal data we collect",
    blocks: [
      p("We collect only the data we need to provide the Platform. It falls into the groups below."),
      h("2.1 Information you provide to us"),
      ul(
        "Account and contact details: your mobile number (verified with a one-time password), an optional alternate login number, your name and your email address",
        "Profile details: a profile photo if you choose to add one, taken with your camera or selected from your photo library",
        "Delivery details: the names, phone numbers and postal addresses you save for Cikka Mall orders and returns",
        "Bill-payment details: the biller, the account, card or customer reference and the amount for each bill you choose to pay or fetch",
        "Saved card details: the limited card information described in section 6",
        "Support communications: messages, photos and other attachments you send to our support team, support tickets, and our replies",
        "Reviews and feedback: ratings, comments, photos or videos you post about products or the Platform",
        "Referral details: the referral code you enter or share",
      ),
      h("2.2 Information created when you use the Platform"),
      ul(
        "Transaction records: bill payments, Cikka Mall orders, payment status, refunds, returns, exchanges and damage claims",
        "Rewards records: CI Points and cashback earned, held, reversed, spent or expired, vouchers and coupons you redeem, and referral rewards",
        "Notifications: the alerts and messages we send you and whether they were delivered, opened or dismissed",
        "Order and delivery tracking events received from sellers and courier partners",
      ),
      h("2.3 Information collected automatically from your device"),
      ul(
        "Device and technical data: device model and type, operating system and version, app version, language, a device identifier and your IP address",
        "Push-notification token, so we can deliver payment, order and rewards alerts to your device",
        "Usage and diagnostic data: which screens and features you use, timestamps, performance information and error or crash information",
        "Security signals: indicators we use to detect abuse, such as repeated failed OTP attempts or several accounts being created from one device",
      ),
      h("2.4 Information from third parties"),
      ul(
        "Payment partners: whether a payment succeeded, failed or was refunded, and masked card details returned after you save a card",
        "Bill-payment partners and billers: bill amounts, due dates and payment confirmations for the billers you select",
        "Sellers and couriers: order, shipment and delivery status",
        "Voucher partners: voucher issue and redemption status",
      ),
    ],
  },
  {
    id: "not-collected",
    title: "3. Information we do not collect",
    blocks: [
      ul(
        "We do not store your full card number or card CVV",
        "We do not collect your UPI PIN, card PIN or net-banking credentials. These are entered only on your bank's or payment partner's own secure screens",
        "We do not read your SMS messages or access your contact list",
        "We do not collect your precise location",
        "We do not receive your biometric data. If you turn on Face ID or fingerprint unlock, the check happens on your device and only a yes or no result is used by the app",
      ),
    ],
  },
  {
    id: "consent-basis",
    title: "4. Consent and lawful use",
    blocks: [
      p("We process your personal data on the basis of your consent, which you give when you create an account and accept this Policy and our Terms of Service, and for the other lawful purposes permitted by the DPDP Act, such as performing a transaction you ask for, complying with the law, responding to a security emergency, and preventing fraud."),
      p("You can withdraw your consent at any time by deleting your account (see section 13) or by writing to us. Withdrawing consent does not affect processing already done, and we may be unable to provide the Platform without data that is needed for it to work."),
      p("Some permissions are optional and are requested only when a feature needs them: the camera or photo library for a profile photo, and notifications for alerts. You can change them at any time in your phone's settings."),
    ],
  },
  {
    id: "how-we-use",
    title: "5. How we use your personal data",
    blocks: [
      h("5.1 To provide the Platform"),
      ul(
        "Create your account, verify your number and keep you signed in securely",
        "Process bill payments, orders, deliveries, refunds, returns and exchanges",
        "Calculate, credit, hold, reverse and redeem CI Points, cashback, vouchers and referral rewards",
        "Show your saved cards, addresses, order history and reward balances",
        "Send OTPs, payment confirmations, order updates and reward alerts",
      ),
      h("5.2 To keep the Platform and our users safe"),
      ul(
        "Detect, investigate and prevent fraud, abuse, money-laundering risk and misuse of rewards, referrals and promotions",
        "Detect duplicate or linked accounts and unusual activity",
        "Enforce our Terms of Service and protect our rights, our users and our partners",
      ),
      h("5.3 To support you and improve Cikka"),
      ul(
        "Respond to support tickets, resolve disputes and handle complaints",
        "Understand how the app is used, fix errors and improve performance, design and features",
        "Send service announcements and, where you have not opted out, offers and rewards updates",
      ),
      h("5.4 To meet legal obligations"),
      ul(
        "Maintain accounting, tax, payment and transaction records",
        "Respond to lawful requests from courts, regulators and law-enforcement agencies",
        "Comply with the requirements of our banking, payment and bill-payment partners",
      ),
      p("We do not sell your personal data. We do not share it with third parties for their own advertising."),
    ],
  },
  {
    id: "cards-payments",
    title: "6. Cards and payment data",
    blocks: [
      p("Card payments on the Platform are handled by our payment partner, Razorpay, using card tokenisation as required by the Reserve Bank of India. When you save a card, the card is tokenised by the payment partner and your bank's card network. The Platform receives only a token reference, which cannot be used outside the merchant it was issued for."),
      h("What we keep for a saved card"),
      ul(
        "The token reference issued by the payment partner",
        "The last four digits of the card, the card network (for example Visa, Mastercard or RuPay) and the issuing bank",
        "The card's expiry month and year, and the name on the card, so that we can show the card to you and match it to your bank",
      ),
      h("What we never keep"),
      ul("The full card number", "The CVV or card PIN", "Your UPI PIN or net-banking credentials"),
      p("You can remove a saved card from the app at any time. Removing it ends our ability to use that token for future charges. Payments are authorised on your bank's or payment partner's secure page, and your bank's or partner's own privacy policy applies to the data they handle."),
    ],
  },
  {
    id: "rewards-referrals",
    title: "7. Rewards, vouchers and referrals",
    blocks: [
      p("To run CI Points, cashback, vouchers and the referral program we keep a ledger of rewards earned and spent against your account, and the transactions and vouchers they relate to. We use this ledger to credit and reverse rewards correctly, to answer your questions, and to detect abuse."),
      p("If you use a referral link, we record that link against the new account. The person who referred you can see that a referral was successful and the reward status, but not your other personal data. If you refer others, we do not receive their contact lists. You should share your link only with people who are willing to receive it."),
      p("When you redeem a voucher or coupon, we pass the minimum information needed to our voucher partner to issue it, and we store the resulting code and status in your account."),
    ],
  },
  {
    id: "sharing",
    title: "8. Who we share your data with",
    blocks: [
      p("We share personal data only where it is needed to run the Platform or where the law requires. We make sure these parties use it only for the purpose we share it for and protect it appropriately."),
      ul(
        "Payment partners (such as Razorpay): to process payments, refunds and card tokens",
        "Bill-payment and utility partners (such as Setu and InstantPay, through the Bharat BillPay system) and billers: to fetch your bills, pay them and confirm payment",
        "Sellers on Cikka Mall: your name, delivery address and phone number, so they can pack, ship and support your order",
        "Logistics partners (such as Shipway and the couriers it works with): your name, address and phone number, to deliver and collect returns",
        "Voucher and rewards partners (such as Hubble) and brands: to issue and redeem vouchers and coupons",
        "Communication providers (such as MSG91 for SMS, Resend for email, Meta for WhatsApp messages and Expo for push notifications): your contact details and the content of the messages we ask them to send",
        "Cloud hosting, storage and infrastructure providers: who store and process data on our behalf under confidentiality and security obligations",
        "Professional advisers such as auditors and lawyers, under duties of confidentiality",
        "Banks, regulators, courts, government authorities and law-enforcement agencies: where the law requires it, or to detect and prevent fraud or protect legal rights",
        "A successor business: if Cikka is involved in a merger, acquisition, financing or sale of assets, your data may be transferred subject to this Policy",
      ),
      p("We may share aggregated or anonymised information that does not identify you, for example for analytics and reporting."),
    ],
  },
  {
    id: "third-party",
    title: "9. Third-party services and links",
    blocks: [
      p("The Platform links to and integrates with services run by others, including payment pages, biller sites, courier tracking pages and brand voucher pages. We do not control these services and are not responsible for their content or privacy practices. Before you give them your data, read their privacy policies."),
    ],
  },
  {
    id: "communications",
    title: "10. Notifications and communications",
    blocks: [
      ul(
        "Transactional messages: OTPs, payment and order confirmations, refund updates, security alerts and legal notices are essential to the service and are sent whether or not you have opted out of promotions",
        "Promotional messages: offers, reward updates and campaigns are optional. You can switch them off in the app's notification settings, in your phone's settings, or by writing to us",
        "Channels we may use: push notifications, in-app notifications, SMS, email and WhatsApp",
        "Our messages are sent through registered sender IDs and templates. We will never ask for your OTP, UPI PIN, card PIN or CVV by any channel",
      ),
    ],
  },
  {
    id: "website",
    title: "11. Our website and cookies",
    blocks: [
      p("The cikka.club website uses only the cookies and local storage that are needed for the site to function, and basic technical logs such as your IP address and browser type to keep the site secure. The account-deletion page does not store your mobile number or OTP after you leave it."),
    ],
  },
  {
    id: "security",
    title: "12. How we protect your data",
    blocks: [
      p("We use technical and organisational safeguards that are appropriate to the sensitivity of the data we hold:"),
      ul(
        "Data is encrypted in transit using HTTPS",
        "Sensitive data is encrypted at rest and card data is tokenised by our payment partner",
        "Your login session is kept in your device's secure storage",
        "Access to personal data inside Cikka is restricted to staff and systems that need it for their work",
        "OTPs are time-limited and single use, and are never visible to our staff",
        "We limit repeated OTP and login attempts to protect against guessing and misuse",
        "We review our systems and partners for security on a regular basis",
      ),
      p("No method of transmission or storage is completely secure, so we cannot guarantee absolute security. Keep your phone locked, do not share your OTP or PIN, install updates, and contact us at once if you notice anything suspicious on your account."),
      h("Personal data breaches"),
      p("If a personal data breach affects you, we will notify you and the relevant authority in the manner and within the time required by law, and tell you what happened and what you can do."),
    ],
  },
  {
    id: "retention",
    title: "13. How long we keep data, and account deletion",
    blocks: [
      p("We keep personal data only for as long as it is needed for the purpose it was collected for, or for as long as the law requires. In general:"),
      ul(
        "Profile, saved addresses, saved cards, notifications and device data: while your account is active, and deleted when your account is deleted",
        "Transaction, payment, order, refund and rewards-ledger records: for the period required by applicable tax, accounting, payment and consumer-protection laws, and to resolve disputes",
        "Support tickets and communications: for as long as needed to resolve your issue and to meet our legal and quality obligations",
        "Security and fraud-prevention records: for as long as needed to protect the Platform and our users",
      ),
      h("How to delete your account"),
      p("You can request account deletion at any time from the Help Center in the app. It opens cikka.club/delete-account, where you:"),
      ul(
        "Enter your registered mobile number and verify it with an OTP",
        "Review a list of what will be deleted, forfeited and retained",
        "Confirm the request and acknowledge a final warning",
      ),
      p("Your account is locked immediately, so you can no longer sign in or spend rewards. It is permanently deleted after a 14-day waiting period. During that period you can cancel the deletion by verifying your number on the same page. Orders that are already in progress will continue to be delivered, and any open returns will be handled. Your account is deleted once these are complete."),
      h("What is deleted"),
      ul(
        "Profile details: name, email, profile photo and alternate number",
        "Saved delivery addresses and saved cards",
        "Unused vouchers and coupons",
        "Notifications, push-notification tokens, device identifiers and usage history",
        "Your referral code and link",
      ),
      h("What is forfeited"),
      ul("Unused CI Points, cashback balance and pending rewards. These have no cash value, cannot be restored, transferred or paid out, and are lost when the account is deleted"),
      h("What we are required to keep"),
      p("The law requires us to keep certain records after an account is deleted. We keep order and payment records and the rewards-ledger history for the period required by applicable tax, accounting, payment and consumer-protection laws. After deletion these records are kept in a form that no longer directly identifies you. They are used only for legal, audit, fraud-prevention and dispute purposes and are deleted when the retention period ends."),
    ],
  },
  {
    id: "rights",
    title: "14. Your rights",
    blocks: [
      p("Under the DPDP Act and other applicable law you have the right to:"),
      ul(
        "Access: get a summary of the personal data we hold about you and how it is processed, and who we have shared it with",
        "Correction and updating: ask us to correct inaccurate data and complete incomplete data. You can edit most profile details yourself in the app",
        "Erasure: ask us to delete your personal data, which you can do by deleting your account as described in section 13, subject to what we must keep by law",
        "Withdraw consent: stop optional processing such as promotional messages at any time",
        "Grievance redressal: have your complaint about our handling of your data addressed by our Grievance Officer",
        "Nomination: nominate another person to exercise your rights if you die or become unable to do so",
      ),
      p(`To exercise a right, email ${SUPPORT_EMAIL} from the email address linked to your account, or write to us through the Help Center in the app. We may ask you to verify your identity first to protect your account. We will respond within the time required by law.`),
    ],
  },
  {
    id: "children",
    title: "15. Children",
    blocks: [
      p("The Platform is intended only for people aged 18 and over, and we do not knowingly collect personal data from anyone under 18. If you believe a child has created an account, contact us at once and we will delete it."),
    ],
  },
  {
    id: "storage",
    title: "16. Where your data is stored",
    blocks: [
      p("Your data is stored on secure servers run by our cloud and infrastructure providers. Some of these providers, or their support teams, may store or process data on servers located inside or outside India. Wherever data is processed, we require the provider to protect it to the standard this Policy sets and to follow applicable law, including any restrictions on transfers outside India."),
    ],
  },
  {
    id: "changes",
    title: "17. Changes to this Policy",
    blocks: [
      p("We may update this Policy to reflect changes in the Platform, our partners or the law. We will change the date at the top of this page and, for significant changes, tell you in the app or by email. Where the law requires your fresh consent, we will ask for it. Continuing to use the Platform after an update means you accept the updated Policy."),
    ],
  },
  {
    id: "grievance",
    title: "18. Grievance Officer and contact",
    blocks: [
      p(`If you have a question, a complaint or a request about your personal data, contact the Grievance Officer of ${COMPANY}:`),
      ul(`Email: ${SUPPORT_EMAIL}`, "In the app: Help Center, then raise a support ticket"),
      p("Please include your registered mobile number and a description of your concern. We will acknowledge your complaint and resolve it within the time required by applicable law. If you are not satisfied with our response, you may approach the Data Protection Board of India once it is operational, or any other competent authority."),
    ],
  },
];

/* ───────────────────────────── TERMS OF SERVICE ───────────────────────────── */

export const TERMS_INTRO =
  `These Terms of Service ("Terms") are a legal agreement between you and ${COMPANY} ("Cikka", "we", "our", "us"), which operates the Cikka mobile application and the cikka.club website (together, the "Platform"). They govern your use of Cikka Pay (credit card and bill payments), Cikka Mall (shopping from independent sellers), the Rewards Store and all related features. Please read them carefully. By creating an account, or by accessing or using the Platform, you confirm that you have read, understood and agree to be bound by these Terms and by our Privacy Policy. If you do not agree, do not use the Platform.`;

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "agreement",
    title: "1. Agreement and electronic record",
    blocks: [
      p("These Terms, our Privacy Policy, the Referral Program Terms shown in the app, and any rules or terms shown for a specific feature, offer, voucher or product together form the agreement between you and Cikka."),
      p("This agreement is an electronic record under the Information Technology Act, 2000 and the rules made under it. It is generated by a computer system and does not need a physical or digital signature."),
      p("If a feature-specific term conflicts with these Terms, the feature-specific term applies to that feature."),
    ],
  },
  {
    id: "definitions",
    title: "2. Key terms used in this agreement",
    blocks: [
      ul(
        '"Account" means the account you create on the Platform using your mobile number',
        '"Cikka Pay" means the features that let you pay credit card and utility bills through our payment and bill-payment partners',
        '"Cikka Mall" means the marketplace where independent sellers list and sell products to you',
        '"CI Points" and "Cashback" mean the loyalty rewards we credit to your Account, described in section 9',
        '"Partner" means a bank, card network, payment partner, biller, seller, courier, brand or other third party that helps provide a service on the Platform',
        '"Rewards Store" means the section of the app where eligible rewards can be redeemed for vouchers, coupons and other offers',
      ),
    ],
  },
  {
    id: "eligibility",
    title: "3. Eligibility and your account",
    blocks: [
      ul(
        "You must be at least 18 years old and capable of entering a legally binding contract under Indian law. The Platform is not for minors",
        "You must be using the Platform from India and use it only for lawful purposes",
        "You sign in with your mobile number and a one-time password. You must use a number that belongs to you",
        "You must provide accurate, current and complete information, and update it if it changes",
        "You are responsible for all activity on your Account. Keep your phone, OTPs, app lock and any PIN confidential, and tell us at once if you suspect unauthorised use",
        "One person may hold one Account. Creating duplicate, false or linked accounts to gain rewards is prohibited",
        "We may ask for additional information or verification where the law, our Partners or our fraud checks require it, and we may limit features until it is provided",
        "We may refuse to open, or may suspend or close, an Account at our reasonable discretion, as set out in section 16",
      ),
    ],
  },
  {
    id: "services",
    title: "4. The services and our role",
    blocks: [
      p("Cikka is a technology platform. Through the Platform you can pay bills, shop from independent sellers, earn rewards and redeem them for vouchers and offers."),
      ul(
        "Cikka is not a bank, a non-banking financial company or a payment system operator, and does not accept deposits or provide loans or credit",
        "Payment services are provided by licensed and authorised Partners. Cikka acts as a facilitator and does not hold your money as a bank or wallet provider",
        "Products on Cikka Mall are sold by independent sellers. Cikka is not the seller of those products unless the listing clearly says so",
        "Vouchers and coupons are issued by brands and voucher partners and are governed by their own terms",
        "Features, partners, billers, offers and prices can change, and some features may not be available to all users or in all areas",
      ),
    ],
  },
  {
    id: "partners",
    title: "5. Partners and third-party services",
    blocks: [
      p("The Platform depends on services from Partners, including payment partners, bill-payment systems, banks, card networks, billers, sellers, logistics providers and voucher partners. Your use of a Partner's service may also be subject to that Partner's terms and privacy policy."),
      p("We are not responsible for a Partner's acts, omissions, downtime, delays, charges or policies. Where a problem arises with a Partner, we will help you raise and follow up the issue, but the resolution depends on the Partner."),
    ],
  },
  {
    id: "payments",
    title: "6. Payments",
    blocks: [
      ul(
        "You authorise us and our payment Partners to process the payments you start on the Platform using the payment method you choose, including a saved card. We will charge a saved card only for transactions you start or approve",
        "Payments are authorised on your bank's or payment Partner's secure page. You are responsible for checking the biller, amount, product and other details before you confirm a payment",
        "Any fee, convenience charge or tax that applies to a transaction is shown before you confirm it. Prices on the Platform include applicable taxes unless stated otherwise",
        "We are not responsible for failures, delays or errors caused by banks, card networks, UPI or other payment systems, billers or other external systems",
        "If money is debited but the transaction fails or is not completed, the amount is reversed or refunded to your original payment method by the Partner and the bank according to applicable banking timelines. See section 12",
        "You must not use a card, bank account or payment instrument that does not belong to you",
        "We may decline, hold or reverse a transaction that we reasonably believe is fraudulent, unauthorised, in breach of these Terms or prohibited by law or by a Partner",
      ),
    ],
  },
  {
    id: "bill-payments",
    title: "7. Cikka Pay: credit card and bill payments",
    blocks: [
      ul(
        "Bill details, such as the amount due and due date, are fetched from the biller or bill-payment system and are shown as received. We do not control their accuracy or timeliness",
        "Payments are routed to the biller through the Bharat BillPay system or other Partners. The time taken for the biller to credit your payment depends on the biller and the bank. Make payments before the due date with enough time for crediting",
        "We are not liable for late-payment fees, interest, penalties or any effect on your credit score arising from a delay or failure by a biller, bank or other external party, or from your own late payment",
        "Once a payment has been successfully credited to a biller it generally cannot be recalled by us. Disputes about the underlying bill must be taken up with the biller",
        "Rewards on bill payments depend on the biller, payment method, amount and the reward rules in force at the time, and are credited only after the payment is confirmed",
      ),
    ],
  },
  {
    id: "mall",
    title: "8. Cikka Mall: orders, delivery, returns and exchanges",
    blocks: [
      h("Ordering"),
      ul(
        "When you place an order you make an offer to buy. The order is confirmed when the seller accepts it and payment is successful",
        "Product information, images, prices, stock and delivery estimates are provided by sellers and may change. If an item is unavailable or a price was shown by mistake, we or the seller may cancel the order and refund what you paid",
        "You are responsible for giving a correct and complete delivery address and phone number",
      ),
      h("Delivery"),
      ul(
        "Delivery is carried out by the seller's logistics Partners. Delivery times are estimates and are not guaranteed",
        "Risk in the product passes to you on delivery. Please check the package on receipt and report any damage promptly through the app",
      ),
      h("Returns, exchanges and damage claims"),
      ul(
        "Returns and exchanges are available only where the product and order screens say so, within the stated window, and subject to the product being in the required condition",
        "For damaged, defective or wrong items you may be asked to provide clear photos or other evidence through the app",
        "Return and exchange requests are reviewed, and a pick-up may be arranged. Approval and the remedy (refund, replacement or exchange) depend on the review and the seller's policy for that product",
        "Some products, such as personalised, perishable, hygiene-related or digital items, may not be returnable",
      ),
      p("Seller-related obligations under consumer law, such as the warranty and invoice for a product, are those of the seller. We will help you raise and follow up the matter."),
    ],
  },
  {
    id: "rewards",
    title: "9. Rewards: CI Points and Cashback",
    blocks: [
      h("Nature of rewards"),
      ul(
        "CI Points and Cashback are loyalty rewards, offered at our discretion. They are not money, not a deposit, not a prepaid payment instrument, and not electronic money. They have no fixed monetary value and are not legal tender",
        "Rewards cannot be withdrawn as cash, transferred to another person or Account, sold, or exchanged for anything other than the benefits we make available on the Platform",
        "Rewards are for personal use by the Account holder only",
      ),
      h("Earning and holding"),
      ul(
        "Rewards are credited only for qualifying transactions that complete successfully, and only according to the reward rules, rates and caps shown on the Platform at that time",
        "Some rewards are held for a period, for example while a return or refund window is open, and are released only when the period ends without a cancellation, refund or return",
        "Rewards for a transaction that is cancelled, refunded, returned or reversed are reversed. If you have already used those rewards we may deduct the equivalent value from future rewards or limit your use of the Account",
        "Sign-up, profile-completion and referral rewards are subject to the conditions shown for them, including completing the required steps and a qualifying first transaction",
      ),
      h("Using rewards"),
      ul(
        "Rewards can be redeemed only for the options shown in the app, and each option may have its own minimum, maximum, eligibility and availability",
        "Redemption is final once a voucher or coupon is issued, except as required by law",
      ),
      h("Changes, expiry and loss of rewards"),
      ul(
        "We may change, suspend or discontinue the reward program, reward rates, caps and redemption options at any time. We will tell you of significant changes where practicable",
        "Rewards may expire as shown for them, and unused rewards are forfeited when an Account is closed or deleted",
        "We may withhold, reverse or cancel rewards and close Accounts where we find or reasonably suspect fraud, abuse, self-referral, use of duplicate or linked accounts, manipulation of offers or a breach of these Terms",
      ),
      h("Taxes"),
      p("Rewards may have tax consequences for you under applicable law. You are responsible for your own tax obligations. Where the law requires us to deduct or collect tax or to report rewards, we will do so."),
    ],
  },
  {
    id: "vouchers",
    title: "10. Vouchers and coupons",
    blocks: [
      ul(
        "Vouchers and coupons are issued by the relevant brand or voucher partner. The brand's terms, including validity, minimum spend, usage limits and exclusions, apply to them",
        "A voucher or coupon is shown in your Account after it is issued. Keep the code and PIN confidential. Cikka is not responsible for a code that you share or that is used by someone else",
        "Expired, used or partly used vouchers are generally not refundable or replaceable. If a code is invalid or does not work, raise a support ticket promptly and we will take it up with the partner",
        "We do not control the products or services provided by a brand against a voucher",
      ),
    ],
  },
  {
    id: "referral",
    title: "11. Referral program",
    blocks: [
      p("You may invite friends to join Cikka using your personal referral link. Referral rewards are governed by the Referral Program Terms shown in the app, which may change from time to time and are part of this agreement."),
      ul(
        "Referral rewards apply only to genuine new users who join through your link and complete the required steps",
        "Self-referral, creating accounts for yourself or others to claim rewards, paid or automated promotion of your link and any misleading or spam promotion are prohibited, and the related rewards can be reversed and Accounts closed",
        "Share your link only with people who are willing to receive it, and do not collect or send personal data about others without their permission",
      ),
    ],
  },
  {
    id: "refunds",
    title: "12. Refunds and cancellations",
    blocks: [
      h("How refunds work"),
      ul(
        "We handle refund requests for transactions made through the Platform. Approval is subject to verification and these Terms",
        "Approved refunds are returned to the original payment method. They are typically processed within 5 to 10 business days, depending on your bank or card issuer and the Partner involved",
        "Failed or incomplete payments where money was debited are reversed to the original payment method by the payment Partner and your bank according to applicable banking timelines",
        "Rewards earned on a refunded, cancelled or returned transaction are reversed",
      ),
      h("Cancellations"),
      ul(
        "A Cikka Mall order can be cancelled before it is shipped, subject to the order screen. A cancelled, unshipped order is refunded in full",
        "After shipment, an order cannot be cancelled and may only be returned if it is eligible for return",
        "A bill payment that has been successfully credited to a biller usually cannot be cancelled by us. Contact the biller about the bill",
      ),
      h("When a refund may not be available"),
      ul(
        "Vouchers and coupons that have been issued and redeemed",
        "Products that are not eligible for return, or that do not meet the return conditions",
        "Transactions that are found to be fraudulent, abusive or in breach of these Terms",
      ),
      p(`To request a refund or report a payment problem, raise a support ticket in the Help Center or email ${SUPPORT_EMAIL} with your registered mobile number and the transaction or order details.`),
    ],
  },
  {
    id: "conduct",
    title: "13. Acceptable use",
    blocks: [
      p("You agree not to:"),
      ul(
        "Use the Platform for any unlawful purpose, to pay for illegal goods or services, or to launder money or finance unlawful activity",
        "Provide false, misleading or someone else's information, or impersonate another person",
        "Use a payment card, bank account or phone number that is not yours",
        "Exploit, manipulate or attempt to exploit rewards, offers, referrals or any weakness in the Platform, including through fake or multiple accounts, scripts, bots or emulators",
        "Interfere with, probe, overload or attempt to gain unauthorised access to the Platform, our systems, other users' accounts or our Partners' systems",
        "Copy, scrape, reverse-engineer, decompile or resell any part of the Platform",
        "Post content that is unlawful, abusive, defamatory, infringing or misleading",
        "Harass or abuse our staff, sellers or other users",
      ),
    ],
  },
  {
    id: "monitoring",
    title: "14. Fraud prevention and monitoring",
    blocks: [
      p("To protect users, Partners and the Platform, we monitor activity for fraud, abuse and unlawful use. We may delay or hold a transaction or reward, ask you for more information, restrict features, or report suspicious activity to the relevant authorities. You agree to cooperate with reasonable verification requests."),
    ],
  },
  {
    id: "user-content",
    title: "15. Your content and feedback",
    blocks: [
      p("You keep ownership of the reviews, photos, videos, support attachments and other content you submit. You give Cikka a non-exclusive, worldwide, royalty-free licence to host, store, display and use that content to operate, support, moderate and improve the Platform, and to display reviews and ratings to other users."),
      p("You confirm that you have the right to submit your content and that it does not violate any law or anyone's rights. We may remove content that breaches these Terms. Feedback and suggestions you give may be used by us without any obligation to you."),
    ],
  },
  {
    id: "suspension",
    title: "16. Suspension and termination",
    blocks: [
      ul(
        "We may suspend, restrict or close your Account, and withhold or reverse rewards, if you breach these Terms, if we suspect fraud or abuse, if required by law, a regulator or a Partner, or if your Account has been inactive for a long period",
        "Where practicable we will tell you why and give you a chance to respond, but we may act immediately where needed to protect users or comply with the law",
        "You may stop using the Platform and delete your Account at any time (see section 17)",
        "Closing or deleting an Account does not affect rights and duties that arose before it, or provisions that are meant to continue, such as those on liability, intellectual property, disputes and governing law",
      ),
    ],
  },
  {
    id: "deletion",
    title: "17. Deleting your account",
    blocks: [
      p("You can request deletion of your Account from the Help Center in the app, which opens cikka.club/delete-account. You verify your mobile number with an OTP, review what will be deleted, forfeited and retained, and confirm. Your Account is locked at once and permanently deleted after a 14-day waiting period, during which you can cancel."),
      ul(
        "Orders already in progress will continue to be delivered, and open returns will be handled. Your Account is deleted once they are complete",
        "Unused CI Points, Cashback, pending rewards and unused vouchers and coupons are forfeited and cannot be restored or paid out",
        "Some records must be kept by law, as explained in our Privacy Policy",
      ),
    ],
  },
  {
    id: "notifications",
    title: "18. Communications",
    blocks: [
      p("By using the Platform you agree that we may contact you by push notification, in-app message, SMS, email and WhatsApp for service, security and legal purposes, and for offers and updates unless you opt out of promotional messages. Opting out of promotions does not stop essential account and transaction messages. We will never ask you for your OTP, UPI PIN, card PIN or CVV."),
    ],
  },
  {
    id: "ip",
    title: "19. Intellectual property and licence",
    blocks: [
      p("The Platform, including its software, design, text, graphics, logos, trade names, the Cikka and CI Points names and all related intellectual property, belongs to Cikka or its licensors and is protected by law. Third-party names and logos belong to their owners."),
      p("We give you a limited, personal, non-exclusive, non-transferable, revocable licence to install and use the app on your own device for your personal, non-commercial use, in line with these Terms. All other rights are reserved. You may not remove any notices, modify or create derivative works of the Platform, or use our marks without our written permission."),
    ],
  },
  {
    id: "disclaimer",
    title: "20. Disclaimers",
    blocks: [
      ul(
        'The Platform is provided on an "as is" and "as available" basis. To the fullest extent permitted by law we do not promise that it will be uninterrupted, error-free or free from harmful components, or that any particular reward, offer, price or product will be available',
        "We do not guarantee the quality, safety, legality or suitability of products sold by sellers or of services or vouchers provided by Partners",
        "Information on the Platform is for general use and is not financial, tax or legal advice",
        "We may carry out maintenance, upgrades or changes that temporarily affect access to the Platform",
      ),
    ],
  },
  {
    id: "liability",
    title: "21. Limitation of liability",
    blocks: [
      p("To the maximum extent permitted by law:"),
      ul(
        "Cikka will not be liable for any indirect, incidental, special or consequential loss, or for loss of profit, goodwill, data or opportunity",
        "Cikka will not be liable for delays, failures, errors or losses caused by banks, card networks, payment systems, billers, sellers, couriers, brands or other Partners or by events outside our reasonable control",
        "Cikka will not be liable for changes in the value, availability or terms of rewards",
        "Cikka will not be liable for loss caused by you sharing your OTP, PIN, device or Account access with anyone, or by using the Platform in breach of these Terms",
        "Where we are found liable to you, our total liability for any claim arising from the use of the Platform is limited to the amount you paid us, if any, for the transaction that gave rise to the claim",
      ),
      p("Nothing in these Terms excludes or limits any liability that cannot be excluded or limited under applicable law, including your rights as a consumer."),
    ],
  },
  {
    id: "indemnity",
    title: "22. Indemnity",
    blocks: [
      p("You agree to compensate and hold harmless Cikka, its directors, employees and Partners against any claim, loss, damage or expense, including reasonable legal fees, that arises from your breach of these Terms, your violation of any law or third-party right, or your misuse of the Platform."),
    ],
  },
  {
    id: "force-majeure",
    title: "23. Events beyond our control",
    blocks: [
      p("We are not liable for any failure or delay in performing our obligations caused by events beyond our reasonable control, such as natural disasters, epidemics, war, civil disturbance, strikes, power or network failures, failures of banking or payment systems, actions of governments or regulators, or the failure of Partners or cloud providers."),
    ],
  },
  {
    id: "changes",
    title: "24. Changes to the Platform and these Terms",
    blocks: [
      p("We may change, add or remove features and may change these Terms from time to time, for example to reflect changes in the law, our Partners or the Platform. We will change the date at the top of this page and tell you about significant changes in the app or by email. If you continue to use the Platform after a change takes effect, you accept the updated Terms. If you do not agree, stop using the Platform and delete your Account."),
    ],
  },
  {
    id: "grievance",
    title: "25. Grievance redressal and dispute resolution",
    blocks: [
      p("We want to resolve your concerns quickly."),
      ul(
        `Step 1: raise a support ticket in the Help Center or email ${SUPPORT_EMAIL}, with your registered mobile number and the details of the issue. Our support team will review it and reply`,
        `Step 2: if you are not satisfied with the reply, ask for your complaint to be escalated to the Grievance Officer at ${SUPPORT_EMAIL}. We will acknowledge and resolve it within the time required by applicable law`,
        "Step 3: if the issue is still not resolved you may approach the courts or other forums available to you under law, including consumer forums",
      ),
      p("These Terms are governed by the laws of India. Subject to any right you have under consumer-protection law to approach another forum, the courts in India have jurisdiction over any dispute arising from these Terms or the Platform."),
    ],
  },
  {
    id: "general",
    title: "26. General",
    blocks: [
      ul(
        "Entire agreement: these Terms, together with the documents they refer to, are the whole agreement between you and Cikka about the Platform",
        "Severability: if any part of these Terms is found to be unenforceable, the rest stays in force",
        "No waiver: if we do not enforce a right immediately, we do not give it up",
        "Assignment: you may not transfer your rights or duties under these Terms. We may transfer ours to a group company or a successor to our business",
        "Notices: we may give you notice in the app, by push notification, SMS, email or on this website. Notices to us should be sent to the email address below",
        "Language: if these Terms are translated, the English version prevails",
      ),
    ],
  },
  {
    id: "contact",
    title: "27. Contact us",
    blocks: [
      p(`${COMPANY}`),
      ul(`Email support: ${SUPPORT_EMAIL}`, "In the app: Help Center, then raise a support ticket"),
    ],
  },
];
