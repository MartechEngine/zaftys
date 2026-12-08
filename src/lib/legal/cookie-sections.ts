import type { LegalSection } from "@/components/legal/LegalDocument";

export const cookieIntro =
  "This Cookie Policy explains how ZAFTYS may use cookies and similar technologies on https://zaftys.com/. Read it together with the Privacy Policy.";

export const cookieSections: LegalSection[] = [
  {
    id: "what",
    title: "1. What are cookies?",
    blocks: [
      {
        type: "p",
        text: "Cookies are small files or similar identifiers that may be stored on a device when a website is accessed. They may help websites function, remember preferences, maintain sessions, improve security, understand usage and measure performance.",
      },
    ],
  },
  {
    id: "types",
    title: "2. Types of cookies ZAFTYS may use",
    blocks: [
      {
        type: "h3",
        text: "Strictly necessary",
      },
      {
        type: "p",
        text: "Required for website operation, security, authentication, session management, form functionality, fraud prevention and basic technical function.",
      },
      {
        type: "h3",
        text: "Preference",
      },
      {
        type: "p",
        text: "May remember language, display preferences, region or other choices.",
      },
      {
        type: "h3",
        text: "Analytics",
      },
      {
        type: "p",
        text: "Where enabled, help understand visitors, pages viewed, traffic sources, campaigns, button clicks and form completions. Website analytics may use Google Analytics 4 and Microsoft Clarity, configured in line with applicable privacy requirements. Separately, the ZAFTYS hosting server may record the exact IP address and pages viewed for security and traffic measurement even if analytics cookies are blocked. Approximate city, region and ISP may be derived from that IP via a geolocation lookup. That server log is described in the Privacy Policy and is deleted from hosting after 90 days.",
      },
      {
        type: "h3",
        text: "Marketing, sponsored banners and advertising (Zone B editorial & free tools)",
      },
      {
        type: "p",
        text: "Editorial blog articles (/blog/*), market reports (/reports/*), and free logistics calculators (/free-tools/* and /tools/*) may display ZAFTYS house banners (ZAFTYS TMS, TranZfort), direct B2B sponsor banners, or third-party advertising networks such as Google AdSense. Third-party ad vendors including Google may use cookies to serve ads based on prior visits; users can opt out of personalised advertising via Google Ads Settings (https://adssettings.google.com/) or browser cookie controls. Core commercial product, pricing, login, and legal pages remain free of third-party ad networks.",
      },
      {
        type: "h3",
        text: "Browser-local storage on Free Tools (/free-tools/* and /tools/*)",
      },
      {
        type: "p",
        text: "Free no-login tools such as the LR / Bilty PDF Maker may store your company profile, logo, or recent party entries locally in your browser's localStorage strictly for your convenience. Nothing entered in free tools is uploaded to ZAFTYS servers, and you can clear saved entries anytime using the tool's Reset button.",
      },
    ],
  },
  {
    id: "third-party",
    title: "3. Third-party cookies",
    blocks: [
      {
        type: "p",
        text: "Some functions may be provided by third parties (analytics, maps, video, communication, security or embedded content). Those providers may place their own cookies under their policies.",
      },
    ],
  },
  {
    id: "consent",
    title: "4. Consent and managing cookies",
    blocks: [
      {
        type: "p",
        text: "Where law requires consent for non-essential cookies, ZAFTYS will provide an appropriate mechanism to accept, reject or manage optional cookies. Strictly necessary cookies may continue where required for requested functionality.",
      },
      {
        type: "p",
        text: "You can also manage cookies in browser settings. Disabling certain cookies may affect site functionality. Browser controls do not necessarily cover every tracking technology.",
      },
    ],
  },
  {
    id: "retention",
    title: "5. Retention and changes",
    blocks: [
      {
        type: "p",
        text: "Cookies may be session (expire when the browser session ends) or persistent (remain for a defined period). Exact retention depends on the specific technology. ZAFTYS may review usage periodically and remove technologies that are no longer necessary.",
      },
      {
        type: "p",
        text: "This Cookie Policy may be updated when website functionality, analytics, marketing tools or legal requirements change. The latest version will be published on the website.",
      },
    ],
  },
];
