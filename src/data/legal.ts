/**
 * The Privacy Policy and Terms of Service (src/app/privacy-policy, src/app/terms-of-service).
 * Written for a company based in Pakistan whose clients are mainly in the United States, the United Kingdom and Sweden:
 * UK GDPR and the Data Protection Act 2018, the EU GDPR with the Swedish Data Protection Act, US state privacy laws such as
 * the CCPA, and the law of Pakistan. It describes only what the site really does (see src/app/contact/actions.ts,
 * src/app/api/*, src/lib/mongo.ts): no analytics or ad cookies, AI chats are not stored, Growth Checks and tour answers
 * are saved. Update it when that changes. Not legal advice: have it reviewed before launch (open points in docs/to-share.md).
 * Visible copy follows the site rule: no commas, dashes, quotes or exclamation marks.
 */

/** A paragraph, or a list when it is an array */
export type LegalBlock = string | string[];
export type LegalSection = { id: string; heading: string; body: LegalBlock[] };
export type LegalDoc = { title: string; updated: string; intro: string; sections: LegalSection[] };

export const LEGAL_EMAIL = "haseeb@webixus.com";
const UPDATED = "19 December 2026";

export const PRIVACY: LegalDoc = {
  title: "Privacy Policy",
  updated: UPDATED,
  intro:
    "This policy explains what personal data Webixus collects through this website and when we talk with you about our services. It says why we use it and who we share it with and what rights you have. It is written to meet the UK GDPR and the EU GDPR as it applies in Sweden and US privacy laws such as the California Consumer Privacy Act and the laws of Pakistan.",
  sections: [
    {
      id: "who-we-are",
      heading: "Who we are",
      body: [
        "Webixus is an AI company based in Pakistan. We work with clients mainly in the United States and the United Kingdom and Sweden.",
        `Webixus is the controller of the personal data described here. You can reach us about privacy at any time at ${LEGAL_EMAIL}.`,
        "When we build an AI system or a website for a client we may also handle personal data on behalf of that client. In that case the client decides how it is used and our project agreement covers it. This policy does not cover that data.",
      ],
    },
    {
      id: "what-we-collect",
      heading: "What we collect and why",
      body: [
        "We only collect what you choose to give us and a small amount of technical data. Here is each place it happens.",
        [
          "Contact form. Your name and email and if you add them your website and company and topic and message. We use it to reply to you and to prepare a proposal.",
          "Free Growth Check. Your email and phone number and role and language and the answers you give and the growth plan our AI writes for you. We use it to send you your plan and to follow up about it.",
          "Website tour. The answers you give the tour and the pages it shows you and your language. We use it to guide you and to improve the tour. It is not linked to your name unless you also contact us.",
          "AI assistants on our pages. The questions you type are sent to our AI provider so it can write a reply. We do not keep these chats in our database. Please do not share sensitive information in a chat.",
          "Talk to Webi. Your voice and what is said in the call with Webi our AI voice guide. Our voice provider Cartesia turns it into text and runs the call and keeps the audio and the text so we can review calls and improve the answers. We also get an email with a short summary and the text of each call. Please do not share sensitive information in a call.",
          "Newsletter. The form opens your own email app. We receive the email you choose to send and use your address only to send you the newsletter until you ask us to stop.",
          "Emails and calls. What you tell us when you write to us or speak with us.",
          "Technical data. Your IP address is held in server memory for at most ten minutes to stop abuse and spam. Our hosting provider keeps standard server logs for security.",
        ],
      ],
    },
    {
      id: "legal-basis",
      heading: "Our legal basis",
      body: [
        "Under the UK GDPR and the EU GDPR we rely on these legal bases.",
        [
          "Contract. To take the steps you ask for before a contract and to deliver the contract when you become a client.",
          "Legitimate interests. To answer your questions and follow up on a request you made and keep our website safe and improve our services. We always weigh these interests against your rights.",
          "Consent. For the newsletter. You can withdraw it at any time.",
          "Legal obligation. When the law requires us to keep records such as for tax.",
        ],
      ],
    },
    {
      id: "ai",
      heading: "How we use AI",
      body: [
        "Our AI assistants and the Free Growth Check use large language models through OpenRouter. OpenRouter passes your messages to the model provider that writes the reply.",
        "Talk to Webi is a voice call with Webi our AI voice guide. It starts only after you tap it and allow the microphone and you can end it at any time. While you talk Webi can open pages of this website and point to parts of them. It does not see your screen or anything you type. Your voice goes to Cartesia which turns it into text and runs the conversation and speaks the replies. Cartesia keeps the audio and the text of the call so we can review calls and improve the answers.",
        "The growth plan is a suggestion written by AI. AI never makes a decision about you that has legal or similarly significant effects. Our team reads every request before we act on it.",
        "AI answers can be wrong. Please check anything important with us.",
      ],
    },
    {
      id: "sharing",
      heading: "Who we share it with",
      body: [
        "We never sell your personal data. We do not share it for advertising on other websites.",
        "We share it only with service providers who help us run this website and our work. They may use it only to provide their service to us.",
        [
          "Hosting for this website.",
          "Our database provider for Growth Checks and tour answers.",
          "Our email provider for the contact form and our inbox.",
          "OpenRouter and the AI model providers it uses for our AI assistants and the Free Growth Check.",
          "Cartesia which runs the voice calls with our AI.",
          "Cloudinary which delivers the videos on our pages.",
          "Professional advisers and public authorities when the law requires it.",
        ],
      ],
    },
    {
      id: "transfers",
      heading: "International transfers",
      body: [
        "Webixus is based in Pakistan. When you send us information it comes to us in Pakistan. Our service providers may process it in other countries including the United States and countries in the European Union.",
        "The UK and the EU have not decided that Pakistan offers the same level of protection as they do. Where the law requires it we use safeguards such as the standard contractual clauses approved by the European Commission and the UK addendum to them. You can ask us for a copy.",
      ],
    },
    {
      id: "retention",
      heading: "How long we keep it",
      body: [
        [
          "Contact messages and Growth Checks for up to 24 months after our last contact unless you become a client.",
          "Tour answers for up to 12 months.",
          "Client records for as long as the contract runs and then as long as tax and accounting law requires.",
          "Newsletter addresses until you unsubscribe.",
        ],
        "After that we delete the data or make it anonymous.",
      ],
    },
    {
      id: "your-rights",
      heading: "Your rights",
      body: [
        "You can ask us to show you the personal data we hold about you or to correct it or delete it or send it to you in a portable form. You can object to how we use it or ask us to limit it. You can withdraw consent at any time.",
        "We answer within one month. If a request is complex we may need two more months and we will tell you why.",
        "If you are in the UK you can complain to the ICO which is the UK data protection authority at ico.org.uk. If you are in Sweden you can complain to IMY which is the Swedish Authority for Privacy Protection at imy.se. Elsewhere in the EU you can complain to the authority where you live. We would like the chance to help first so please write to us.",
      ],
    },
    {
      id: "united-states",
      heading: "If you live in the United States",
      body: [
        "Residents of California and other US states with privacy laws have the right to know what personal data we collect and why and to delete it and correct it.",
        "In the last 12 months we have collected identifiers such as name and email and phone number. We have collected commercial information such as your interest in our services. We have collected internet activity such as how you used the website tour. We collected all of it directly from you for the purposes in this policy.",
        "We do not sell personal data and we do not share it for cross context behavioral advertising. So there is nothing to opt out of. We still honor Global Privacy Control signals.",
        "To use your rights email us. We answer within 45 days. We may need to confirm who you are first. Someone you authorize can also make a request for you. We will never treat you differently for using these rights.",
      ],
    },
    {
      id: "pakistan",
      heading: "Pakistan",
      body: [
        "As a company based in Pakistan we follow the Prevention of Electronic Crimes Act 2016 and the Electronic Transactions Ordinance 2002. We keep your data confidential and never access or disclose it without lawful authority. We will follow any personal data protection law that comes into force in Pakistan.",
      ],
    },
    {
      id: "children",
      heading: "Children",
      body: [
        "This website and our services are for businesses and adults. They are not meant for anyone under 16 and we do not knowingly collect data from children. If you think a child has sent us data please tell us and we will delete it.",
      ],
    },
    {
      id: "cookies",
      heading: "Cookies and storage",
      body: [
        "We do not use advertising cookies or analytics cookies or tracking pixels.",
        "The website tour saves where you are in the session storage of your browser so it can carry on from page to page. It is deleted when you close the tab. It is needed for a feature you asked for so it does not need consent.",
        "Our fonts are served from our own website so your browser does not contact a font service.",
      ],
    },
    {
      id: "security",
      heading: "Security",
      body: [
        "We use encrypted connections and give access only to the people who need it. No system is perfect. If a breach puts your rights at risk we will tell you and the authorities as the law requires.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      body: [
        "We will update this page when our practices change and change the date at the top. If a change is important we will tell you directly when we can.",
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      body: [`Write to ${LEGAL_EMAIL} with Privacy in the subject. We read every message.`],
    },
  ],
};

export const TERMS: LegalDoc = {
  title: "Terms of Service",
  updated: UPDATED,
  intro:
    "These terms apply when you use this website and when you work with Webixus. By using the website or accepting a proposal from us you agree to them. They are written for clients in the United States and the United Kingdom and Sweden and for the laws of Pakistan where Webixus is based.",
  sections: [
    {
      id: "who-we-are",
      heading: "Who we are",
      body: [
        `Webixus is an AI company based in Pakistan. We work with clients mainly in the United States and the United Kingdom and Sweden. You can reach us at ${LEGAL_EMAIL}.`,
      ],
    },
    {
      id: "using-this-website",
      heading: "Using this website",
      body: [
        "You may use this website to learn about us and to contact us. Please do not misuse it. That means no attempts to break in or overload it or copy it in bulk or send spam through its forms or AI assistants.",
        "The words and design and code and pictures on this website belong to Webixus or to people who let us use them. Client names and logos and reviews belong to those clients.",
      ],
    },
    {
      id: "ai-answers",
      heading: "AI answers and the Free Growth Check",
      body: [
        "Our AI assistants and the Free Growth Check give general information to help you decide. They can make mistakes. They are not legal or financial or other professional advice. The growth plan is a suggestion and our team confirms the details with you before any work starts.",
      ],
    },
    {
      id: "our-services",
      heading: "Our services",
      body: [
        "Every project starts with a written proposal or quote. It sets out what we will deliver and the price and the timeline and how we work together. If the proposal and these terms differ the proposal wins.",
        "Prices on this website are a guide. A price is only fixed once you accept a proposal.",
      ],
    },
    {
      id: "payment",
      heading: "Payment",
      body: [
        "You pay as the proposal says. Unless we agree otherwise prices are in US dollars and do not include taxes or bank fees. If a payment is late we may pause the work until it is paid.",
        "Some systems need services from others such as AI model usage or hosting or a booking tool. The proposal says who pays for them.",
      ],
    },
    {
      id: "results",
      heading: "Results we cannot promise",
      body: [
        "We work hard to get you found and booked. But Google and ChatGPT and other AI tools decide what they show and they change often. So we cannot promise a ranking or a mention or a number of clients or calls. What we do promise is written in your proposal.",
      ],
    },
    {
      id: "what-we-need",
      heading: "What we need from you",
      body: [
        "Give us accurate information and the content and access we ask for on time. Make sure you have the right to share anything you give us. Check and approve the answers your AI gives before it goes live and keep them up to date. You are responsible for what your business offers and promises.",
      ],
    },
    {
      id: "ownership",
      heading: "Who owns the work",
      body: [
        "Once you have paid in full you own the work we made only for you such as your content and your design and the knowledge your AI is trained on.",
        "We keep our own tools and methods and the code we reuse across projects. We give you a licence to use them as part of your system. Tools from others stay under their own licences.",
        "We may show the work in our portfolio. If you would rather we did not just tell us.",
      ],
    },
    {
      id: "confidentiality",
      heading: "Confidentiality",
      body: ["We keep your business information private and use it only for your project. We ask the same of you for our proposals and methods."],
    },
    {
      id: "liability",
      heading: "Our liability",
      body: [
        "Nothing in these terms limits liability that the law does not allow us to limit. That includes death or personal injury caused by negligence and fraud and your rights as a consumer.",
        "Apart from that we are not responsible for indirect losses such as lost profit or lost business or lost data. Our total liability for a project is limited to the amount you paid us for it in the 12 months before the claim.",
        "This website is provided as it is. We try to keep it accurate and available but we cannot promise that it always will be.",
      ],
    },
    {
      id: "consumers",
      heading: "If you are a consumer",
      body: [
        "Most of our clients are businesses. If you buy from us as a consumer in the UK or the EU you have rights under local law that these terms do not take away. These include the right to cancel within 14 days of agreeing to a service bought at a distance. If you ask us to start within those 14 days and then cancel you pay for the work done until then.",
        "Consumers in the United States keep every right their state law gives them.",
      ],
    },
    {
      id: "ending",
      heading: "Ending our work together",
      body: [
        "Either of us can end a project as the proposal says. If a project ends early you pay for the work done until then. We may limit access to this website or our AI assistants for anyone who misuses them.",
      ],
    },
    {
      id: "law",
      heading: "Law and disputes",
      body: [
        "These terms are governed by the laws of Pakistan. If something goes wrong please write to us first and we will try to sort it out within 30 days. If we cannot then the courts of Pakistan decide.",
        "If you are a consumer you can also use the courts and the consumer protection law of the country where you live. In the UK and Sweden that law protects you even when another law is chosen.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to these terms",
      body: [
        "We may update these terms. The date at the top shows the latest version. Changes do not affect a proposal you already accepted unless we both agree.",
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      body: [`Questions about these terms? Write to ${LEGAL_EMAIL}.`],
    },
  ],
};
