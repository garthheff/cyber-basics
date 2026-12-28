import chapters from './chapters.json' with { type: 'json' };

export type Slug = keyof typeof chapters;
export const topics = ['All videos', 'Real Stories', 'Passwords', 'Scams', 'Privacy & security', 'Kids & teens', 'Learn more'] as const;
export type Topic = (typeof topics)[number];

export type StorySource = {
  publisher: string;
  url: string;
  context: string;
};

export type Episode = {
  slug: Slug;
  title: string;
  description: string;
  duration: number;
  topic: Exclude<Topic, 'All videos' | 'Real Stories'>;
  color: string;
  keywords: string;
  source?: StorySource;
};

// Keep the original release order, including when the library is filtered.
export const lessons: Episode[] = [
  {
    slug: 'password-safety',
    title: 'What makes a password strong?',
    description:
      'Sam uses one password for a shop and his email. What happens to his inbox when the shop gets hacked?',
    duration: 177,
    topic: 'Passwords',
    color: '#83dfc9',
    keywords:
      'unique hash hashing fingerprint reuse sign in login passphrase random words password manager',
  },
  {
    slug: 'mfa',
    title: 'Why use a second sign-in step?',
    description:
      'See how multi-factor authentication (MFA) can stop someone who knows Sam’s password.',
    duration: 112,
    topic: 'Passwords',
    color: '#a3d5ff',
    keywords:
      'two factor 2fa code authenticator verification login google microsoft iphone android apps setup guides',
  },
  {
    slug: 'browser-safety',
    title: 'How do websites remember you?',
    description: 'Find out why a website can keep you signed in and when it pays to sign out.',
    duration: 179,
    topic: 'Privacy & security',
    color: '#ffb8d0',
    keywords: 'tabs cookies session log out hotel TV extensions browsing',
  },
  {
    slug: 'password-vaults',
    title: 'How do password managers work?',
    description: 'Follow Sam as he sets up a password vault and learns how to keep it safe.',
    duration: 179,
    topic: 'Passwords',
    color: '#c5b4ff',
    keywords:
      'autofill passphrase encryption apps master passwords apple iphone google android chrome bitwarden 1password setup guides',
  },
  {
    slug: 'data-breach',
    title: 'What is a data breach?',
    description: 'A shop loses Sam’s details. What should he check first, and what can he change?',
    duration: 179,
    topic: 'Privacy & security',
    color: '#ffb985',
    keywords: 'stolen personal information exposed identity hack leaked email',
  },
  {
    slug: 'phishing',
    title: 'Can you spot a phishing scam?',
    description: 'A bank email, a delivery text and a message from a friend. Only one is real.',
    duration: 179,
    topic: 'Scams',
    color: '#ffcf62',
    keywords: 'fake website parcel SMS links email social media',
  },
  {
    slug: 'ai',
    title: 'What is AI hacking?',
    description: 'A familiar voice asks Sam for money. Learn how to check who’s really calling.',
    duration: 173,
    topic: 'Scams',
    color: '#90e2e8',
    keywords: 'voice clone deepfake video artificial intelligence ads investment',
  },
  {
    slug: 'caller',
    title: 'Can you trust caller ID?',
    description: 'The number matches the one on Sam’s bank card. How can a scammer be calling?',
    duration: 132,
    topic: 'Scams',
    color: '#ffab9c',
    keywords: 'phone call spoofing impersonation bank fraud',
  },
  {
    slug: 'help',
    title: 'Help! Have I been hacked?',
    description: 'A pop-up says Margaret’s computer is locked. Should she call the number on screen?',
    duration: 151,
    topic: 'Scams',
    color: '#c4b0fa',
    keywords: 'virus fake warning pop-up popup tech support remote access Windows Microsoft',
  },
  {
    slug: 'how-ai-works',
    title: 'How does AI work?',
    description: 'Sam’s chatbot says his train leaves at 8:15. Did it check the timetable or just predict a convincing answer?',
    duration: 180,
    topic: 'Privacy & security',
    color: '#90e2e8',
    keywords: 'artificial intelligence generative AI agentic agents hallucinations language models verification permissions',
  },
  {
    slug: 'scam-help',
    title: 'I’ve been scammed. Who can help?',
    description:
      'Margaret sent $2,000 to a fake bank caller. Who should she call first, and where can she report the scam in Australia?',
    duration: 180,
    topic: 'Scams',
    color: '#ffda76',
    keywords: 'IDCARE Scamwatch ReportCyber ACSC recovery identity theft hotline licence fraud police',
  },
  {
    slug: 'breach-response',
    title: 'Another data breach. Why isn’t Australia doing anything?',
    description:
      'Margaret hears about the Woolworths breach and asks where the fines are. Sam explains why warnings can come years before a court decision.',
    duration: 180,
    topic: 'Privacy & security',
    color: '#88e0dd',
    keywords:
      'Australia privacy law penalties notifiable data breaches Optus Australian Clinical Labs OAIC IDCARE ReportCyber Credential Protection Register licence identity theft',
  },
  {
    slug: 'social-safety',
    title: 'Staying safe on social media',
    description: 'A $400 coffee machine for $49 on Facebook? Sam checks the ad, then a friend sends him the same deal.',
    duration: 180,
    topic: 'Privacy & security',
    color: '#86e0d6',
    keywords: 'fake ads sponsored shopping retailer scam friend request copied profile holiday photos privacy settings impersonation',
  },
  {
    slug: 'wallet-payments',
    title: 'Why use Apple Pay or Google Wallet?',
    description: 'The number on Sam’s coffee receipt doesn’t match his card. Find out what his phone sent to the shop.',
    duration: 142,
    topic: 'Privacy & security',
    color: '#aeccff',
    keywords: 'digital wallet Google Pay Android Apple Pay card number payment token checkout tap pay contactless',
  },
  {
    slug: 'website-check',
    title: 'Is this the real website?',
    description: 'Sam finds two prices for the same boots. A single extra letter in the web address explains the difference.',
    duration: 161,
    topic: 'Scams',
    color: '#ffbf92',
    keywords: 'online shopping fake shop Google sponsored ads search results HTTPS ABN bookmarks retailer reviews sales',
  },
  {
    slug: 'scams-australia',
    title: 'How scams affect Australians',
    description: 'Margaret lost a $300 holiday deposit. How did a chat over coffee stop Sam falling for the same ad?',
    duration: 155,
    topic: 'Scams',
    color: '#9fe4c8',
    keywords: 'Australia Scamwatch National Anti-Scam Centre government report losses statistics 2025 cabin holiday support family',
  },
  {
    slug: 'bank-callback',
    title: 'I called the bank. How was it a scam?',
    description: 'Margaret gets a text about a $780 purchase. She makes the call herself, but who chose the number?',
    duration: 120,
    topic: 'Scams',
    color: '#ffca69',
    keywords: 'bank impersonation text SMS transfer safe account alert card call back fraud banking app',
  },
  {
    slug: 'family-message',
    title: 'Mum, my phone’s broken',
    description: 'Jess showed Margaret the crack in her phone. Now a message from a new number asks for help with a bill.',
    duration: 115,
    topic: 'Scams',
    color: '#faaccb',
    keywords: 'Hi Mum dad WhatsApp SMS text daughter family impersonation broken mobile emergency car registration Jess',
  },
  {
    slug: 'mygov-warning',
    title: 'Will myGov lock me out?',
    description: 'Sam is waiting for a Medicare rebate. An email warns he could lose access to myGov today. Where should he check?',
    duration: 120,
    topic: 'Scams',
    color: '#88dfde',
    keywords: 'government Medicare email Services Australia tax login lockout account scam my.gov.au phishing',
  },
  {
    slug: 'payid-upgrade',
    title: 'Why am I paying the buyer?',
    description: 'Sam’s selling his bike for $180. An email says he needs to pay $100 to upgrade his PayID account.',
    duration: 120,
    topic: 'Scams',
    color: '#c2aeff',
    keywords: 'PayID payment upgrade business account Facebook Marketplace fake confirmation refund overpayment selling',
  },
  {
    slug: 'unexpected-deposit',
    title: 'The $300 was real. So was the scam.',
    description: 'Margaret can see the deposit in her banking app. What could go wrong if she sends the money straight back?',
    duration: 120,
    topic: 'Scams',
    color: '#ffae95',
    keywords: 'mistaken payment unexpected transfer mistaken deposit banking reversal cash refund bank money mule',
  },
  {
    slug: 'app-permissions',
    title: 'What happens when you tap Allow?',
    description: 'Margaret wants to brighten one photo of her grandkids. Does the app need to see her other photos or read her contacts?',
    duration: 135,
    topic: 'Privacy & security',
    color: '#bda9fc',
    keywords: 'app permissions limited access photos contacts camera location privacy settings iPhone iPad Android tablet',
  },
  {
    slug: 'safe-apps',
    title: 'Is that app safe to install?',
    description: 'Two apps have almost identical names and logos. Margaret checks who made them and what the free trial will cost.',
    duration: 140,
    topic: 'Privacy & security',
    color: '#ffd460',
    keywords: 'apps downloads App Store Google Play developer advertising subscriptions reviews remote access screen sharing scam',
  },
  {
    slug: 'device-safety',
    title: 'How safe is your phone or tablet?',
    description: 'Margaret leaves her phone at a café. See how a few settings help protect her photos and get her phone back.',
    duration: 145,
    topic: 'Privacy & security',
    color: '#93e4d8',
    keywords: 'mobile phone tablet passcode lock screen fingerprint face unlock security updates backups lost device Apple Find My Android Find Hub',
  },
];

// This series has its own numbering, matching the title cards in the videos.
export const stories: (Episode & { source: StorySource })[] = [
  {
    slug: 'boat-invoice',
    title: 'The $100,000 boat invoice',
    description: 'The boat was real. So was the order. One change to the invoice could have sent the money to a scammer.',
    duration: 87,
    topic: 'Scams',
    color: '#9edff6',
    keywords: 'South Australia Naracoorte Daniel James business email payment bank details fraud',
    source: {
      publisher: 'ABC South East SA',
      url: 'https://www.abc.net.au/news/2023-06-08/small-business-owner-warns-others-to-look-after-passwords/102454318',
      context: 'On 8 June 2023, the ABC reported how a boat buyer checked the invoice with the business owner before paying.',
    },
  },
  {
    slug: 'footy-tickets',
    title: 'The footy ticket scam',
    description: 'Ben tried to buy footy tickets in Melbourne. Why were strangers chasing him for concert tickets he’d never sold?',
    duration: 101,
    topic: 'Scams',
    color: '#ffce68',
    keywords: 'AFL football Anzac Day identity theft impersonation licence Facebook online resale Ben Riddle',
    source: {
      publisher: 'ABC News',
      url: 'https://www.abc.net.au/news/2023-10-08/identity-theft-facebook-tickets-scammer-taylor-swift-concerts/102932774',
      context: 'Ben Riddle told the ABC how scammers used his name and photos to sell fake tickets. His story appeared on 8 October 2023.',
    },
  },
  {
    slug: 'sim-swap',
    title: 'The $10,000 SIM swap',
    description: 'Andrew still had his phone. How did a security code from his bank end up on someone else’s screen?',
    duration: 120,
    topic: 'Privacy & security',
    color: '#b9adff',
    keywords: 'Townsville Andrew Ryder Optus mobile number porting SMS text message eSIM scam identity theft signal',
    source: {
      publisher: 'ABC North Queensland',
      url: 'https://www.abc.net.au/news/2024-04-10/optus-customer-victim-phone-porting-sim-swap-scam/103676088',
      context: 'On 10 April 2024, the ABC reported how Andrew Ryder lost control of his mobile number when someone switched his SIM and phone provider.',
    },
  },
  {
    slug: 'mattress-sale',
    title: 'The mattress sale scam',
    description: 'A buyer offered the full asking price for Aurnab’s spare mattress. How did he end up paying the buyer?',
    duration: 119,
    topic: 'Scams',
    color: '#ffb7c5',
    keywords: 'online marketplace buying selling fake payment email bank transfer receipt',
    source: {
      publisher: 'Scamwatch',
      url: 'https://www.scamwatch.gov.au/research-and-resources/scams-awareness-week/scam-stories',
      context: 'Aurnab tells his own story in the “Online marketplace scam” section of Scamwatch’s collection.',
    },
  },
  {
    slug: 'louise-facebook',
    title: 'Was it really Louise?',
    description: 'One word in a Facebook message made Louise’s friends suspicious. She was locked out of nearly 20 years of family photos.',
    duration: 139,
    topic: 'Privacy & security',
    color: '#90e0c9',
    keywords: 'Queensland Louise Manning hacked Messenger takeover social media scam backup photos recovery',
    source: {
      publisher: 'ABC News',
      url: 'https://www.abc.net.au/news/2024-11-22/facebook-scam-whats-your-number-question-cybersecurity/104626278',
      context: 'Louise Manning described losing access to her account in an ABC interview published on 22 November 2024. The ABC updated the story on 13 December.',
    },
  },
  {
    slug: 'adelaide-atm',
    title: 'The crypto ATM scam',
    description: 'Six hours after a warning popped up on her computer, an Adelaide woman was feeding $100 notes into a crypto ATM.',
    duration: 136,
    topic: 'Scams',
    color: '#ffb784',
    keywords: 'SAPOL South Australia cryptocurrency bitcoin cash tech support pop-up bank scam officer',
    source: {
      publisher: 'South Australia Police',
      url: 'https://www.police.sa.gov.au/customise-content/homepage/rotating-stories/scams-week/police-officer-dave-saves-the-day-through-scam-intervention',
      context: 'South Australia Police shared the woman’s account of what happened on 20 June 2024. She asked to remain anonymous.',
    },
  },
  {
    slug: 'maggie-romance',
    title: 'The video call that gave him away',
    description: 'Maggie fell in love with a man she met online. Then, during a video call, she heard his voice but saw a different face.',
    duration: 154,
    topic: 'Scams',
    color: '#ffb9cf',
    keywords: 'Maggie Ayres romance scam online dating relationship loan Perth Western Australia Bryan oil rig AI deepfake',
    source: {
      publisher: 'ABC News',
      url: 'https://www.abc.net.au/news/2024-08-28/deepfake-ai-used-in-wa-romance-scams/104279902',
      context: 'Maggie Ayres told the ABC about the call in a report published on 28 August 2024. She suspected a deepfake, but the technology used was never confirmed.',
    },
  },
  {
    slug: 'real-booking',
    title: 'He checked the booking twice',
    description: 'A Melbourne dad checked twice before paying for a London flat. Then the listing vanished.',
    duration: 80,
    topic: 'Scams',
    color: '#a8d5fc',
    keywords: 'London holiday apartment accommodation Booking.com travel Melbourne flat bank transfer refund',
    source: {
      publisher: 'ABC News',
      url: 'https://www.abc.net.au/news/2026-12-27/booking-com-under-fire-travel-scams-warning/107428556',
      context: 'A Melbourne father told the ABC how he checked a bank transfer request with Booking.com twice. His story was published on 27 December 2026.',
    },
  },
  {
    slug: 'real-broome',
    title: 'The shop that went back a month',
    description: 'A Broome camping shop had a backup when ransomware locked its files. The date on that copy made all the difference.',
    duration: 80,
    topic: 'Privacy & security',
    color: '#ffb06d',
    keywords: 'ransomware Broome Western Australia backup restore files passwords sales records camping data loss Bruce',
    source: {
      publisher: 'ABC News',
      url: 'https://www.abc.net.au/news/2017-07-19/wa-not-immune-from-cyber-attacks-mining-companies-vulnerable/8722618',
      context: 'In July 2017, the ABC spoke to the manager of a camping and fishing shop in Broome about how the business recovered from ransomware.',
    },
  },
  {
    slug: 'real-footscray',
    title: 'The house she never owned',
    description: 'Sue’s accountant congratulated her on selling a house in Footscray. She’d never owned one there.',
    duration: 80,
    topic: 'Privacy & security',
    color: '#b7afec',
    keywords: 'ATO Australian Taxation Office tax fraud house accountant myGov identity theft retiree refund Footscray Sue',
    source: {
      publisher: 'ABC Investigations',
      url: 'https://www.abc.net.au/news/2022-12-18/ato-tax-hacked-via-mygov-services-australia-exploit/101781656',
      context: 'The ABC used the name Sue to protect the retiree’s identity. Its report on fraudulent tax returns was published on 18 December 2022.',
    },
  },
  {
    slug: 'real-concert',
    title: 'The date that finally seemed possible',
    description: 'Shankar thought he’d finally meet someone he’d grown close to online. Then two concert tickets changed everything.',
    duration: 80,
    topic: 'Scams',
    color: '#ffb5c7',
    keywords: 'dating romance scam online tickets concert Tara relationship payment Shankar',
    source: {
      publisher: 'Scamwatch',
      url: 'https://www.scamwatch.gov.au/research-and-resources/scams-awareness-week/scam-stories',
      context: 'Shankar describes the planned first date and the concert tickets in the dating scam story on Scamwatch’s collection page.',
    },
  },
  {
    slug: 'real-caravan',
    title: 'The caravan buyer checked the ABN',
    description: 'A buyer checked the business number on a caravan website. The number was real. Who was actually selling the caravan?',
    duration: 73.4,
    topic: 'Scams',
    color: '#b0e3c7',
    keywords: 'ABN Australian Business Number fake site Facebook caravan vehicle deposit delivery',
    source: {
      publisher: 'WA ScamNet',
      url: 'https://www.scamnet.wa.gov.au/scamnet/d/Resource_Library/Publications/3JPFX98GBMMAQIQZ6R9TU23MDLEWHO/8PR4PJ7UZ5LDB7R.pdf/2025-WA-Scamnet-Year-in-Review.pdf#page=10',
      context: 'The caravan buyer’s experience is on page 10 of WA ScamNet’s 2025 Year in Review (PDF).',
    },
  },
  {
    slug: 'real-payday',
    title: 'A job where payday kept moving',
    description: 'An online job paid out at first. Why did the worker have to keep putting money in to get paid?',
    duration: 80,
    topic: 'Scams',
    color: '#f5cc73',
    keywords: 'employment task app job work from home wages recruitment money fee commission IDCARE',
    source: {
      publisher: 'Scamwatch',
      url: 'https://www.scamwatch.gov.au/research-and-resources/scams-awareness-week/scam-stories',
      context: 'The employment scam recording and transcript on Scamwatch’s page recount what the worker told IDCARE.',
    },
  },
  {
    slug: 'real-vote',
    title: 'Who asked for a vote?',
    description: 'A familiar fitness account asked Caroline to vote. Soon her Instagram followers were getting the same request from her.',
    duration: 80,
    topic: 'Privacy & security',
    color: '#ffbba6',
    keywords: 'Caroline Pilates vote Instagram takeover social media fitness Bendigo followers account recovery crypto phishing',
    source: {
      publisher: 'ABC Central Victoria',
      url: 'https://www.abc.net.au/news/2023-07-26/bendigo-pilates-teacher-instagram-account-hacked/102630236',
      context: 'In a report published on 26 July 2023, Caroline told the ABC how others received messages from her Instagram account after she was locked out.',
    },
  },
  {
    slug: 'real-rental',
    title: 'Two ads for the same home',
    description: 'One rental applicant found the same photos on a second listing. Her documents and money had already gone to strangers.',
    duration: 80,
    topic: 'Scams',
    color: '#9cd9f1',
    keywords: 'Facebook Marketplace rental property tenant bond rent identity documents payslips application',
    source: {
      publisher: 'WA ScamNet',
      url: 'https://www.scamnet.wa.gov.au/scamnet/d/Resource_Library/Publications/2023_WASN_year_in_review/UJYRCXEMM6XPB7QVVN1DK6OME6K8CK/OBG0F55QO5MZRA5.pdf/2023%2BWA%2BScamNet%2BYear%2Bin%2BReview_WEB.pdf#page=11',
      context: 'WA ScamNet describes the stolen listing photos and the tenant’s application on page 11 of its 2023 Year in Review (PDF).',
    },
  },
  {
    slug: 'real-recovery',
    title: 'The offer to get the money back',
    description: 'An investor lost access to $200,000. Then someone offered to get it back for a fee.',
    duration: 80,
    topic: 'Scams',
    color: '#b8abff',
    keywords: 'recovery investment trading celebrity copied website online reviews fee funds loan',
    source: {
      publisher: 'WA ScamNet',
      url: 'https://www.scamnet.wa.gov.au/scamnet/d/Resource_Library/Publications/3JPFX98GBMMAQIQZ6R9TU23MDLEWHO/8PR4PJ7UZ5LDB7R.pdf/2025-WA-Scamnet-Year-in-Review.pdf#page=9',
      context: 'Read how a second offer followed the original investment scam on page 9 of WA ScamNet’s 2025 Year in Review (PDF).',
    },
  },
  {
    slug: 'real-julian',
    title: 'Why did they keep Julian on the phone?',
    description: 'A caller kept Julian on speakerphone all the way to the shops. A second call gave him the answer he needed.',
    duration: 73.4,
    topic: 'Scams',
    color: '#ffd582',
    keywords: 'ATO tax office call impersonation Julian gift cards phone pressure iTunes',
    source: {
      publisher: 'Scamwatch',
      url: 'https://www.scamwatch.gov.au/research-and-resources/scams-awareness-week/scam-stories',
      context: 'Julian explains how a caller impersonated the Australian Taxation Office in the recording and transcript on Scamwatch’s page.',
    },
  },
  {
    slug: 'real-rewards',
    title: 'The points Selena didn’t have',
    description: 'A supermarket rewards email landed just after a breach made headlines. Selena knew something the sender didn’t.',
    duration: 80,
    topic: 'Scams',
    color: '#abdfac',
    keywords: 'Woolworths Everyday Rewards Qantas points fake email data breach loyalty supermarket Selena phishing',
    source: {
      publisher: 'ABC News',
      url: 'https://www.abc.net.au/news/2026-12-10/woolworths-shoppers-get-scam-emails-after-cyber-attack/107473208',
      context: 'On 10 December 2026 the ABC reported Selena’s experience. The timing alone doesn’t establish that the breach caused the email.',
    },
  },
  {
    slug: 'real-sylvie',
    title: 'Why would a home visit need remote access?',
    description: 'Someone offered Sylvie a Wednesday visit to upgrade her internet. Then they asked her to open her computer.',
    duration: 80,
    topic: 'Scams',
    color: '#a5caff',
    keywords: 'Sylvie remote access NBN technician internet upgrade phone call app computer scam',
    source: {
      publisher: 'Scamwatch',
      url: 'https://www.scamwatch.gov.au/research-and-resources/scams-awareness-week/scam-stories',
      context: 'Sylvie describes the call and its impact on her confidence in the remote access story on Scamwatch’s page.',
    },
  },
  {
    slug: 'real-tipsy',
    title: 'One dog, two names',
    description: 'A Tasmanian animal rescuer recognises a little kelpie in a stranger’s fundraiser. Even the bed in the photo is familiar.',
    duration: 73.4,
    topic: 'Scams',
    color: '#ffbc88',
    keywords: 'Tipsy kelpie Queen Grace animal rescue charity donation Facebook Tasmania dog photos Emma Brightside Farm Sanctuary',
    source: {
      publisher: 'ABC News',
      url: 'https://www.abc.net.au/news/2020-05-12/animal-rescue-charity-finds-pictures-being-used-to-raise-money/12239660',
      context: 'The ABC spoke to Emma from Brightside Farm Sanctuary about the copied kelpie photos in a report published on 12 May 2020.',
    },
  },
  {
    slug: 'real-flood',
    title: 'The thank-you that came from a stranger',
    description: 'After a real flood appeal in Fitzroy Crossing, donors received a thank-you from an account the charity didn’t own.',
    duration: 73.4,
    topic: 'Scams',
    color: '#91ddd5',
    keywords: 'Kimberley Leedal Foundation Fitzroy Crossing flood relief donation fundraiser disaster Instagram charity',
    source: {
      publisher: 'WA Consumer Protection',
      url: 'https://www.wa.gov.au/government/announcements/scammers-pose-real-charity-raising-funds-flood-victims',
      context: 'WA Consumer Protection warned in 2023 that an Instagram account was impersonating the Leedal Foundation after the Kimberley floods.',
    },
  },
  {
    slug: 'real-family',
    title: 'Where did the fundraiser money go?',
    description: 'A Victorian community raised over $64,000 for a grieving family. Who received the donations?',
    duration: 80,
    topic: 'Scams',
    color: '#ffc0ce',
    keywords: 'Victoria GoFundMe crowdfunding fundraising donation Ballarat charity community Hannah McGuire funeral appeal',
    source: {
      publisher: 'ABC News',
      url: 'https://www.abc.net.au/news/2024-10-01/lachlan-morganti-hannah-mcguire-gofundme-stolen-sentence/104412986',
      context: 'The ABC reported on the sentencing of the organiser of the Ballarat fundraiser for Hannah McGuire’s family on 1 October 2024.',
    },
  },
  {
    slug: 'real-appeal',
    title: 'The diagnosis that never existed',
    description: 'A Townsville cancer appeal spread online and through local fundraisers. A doctor’s letter held a crucial clue.',
    duration: 73.4,
    topic: 'Scams',
    color: '#c8b7ff',
    keywords: 'Townsville Queensland fake cancer medical fundraising appeal blog donation crowdfunding GoFundMe',
    source: {
      publisher: 'ABC News',
      url: 'https://www.abc.net.au/news/2020-08-04/woman-jailed-over-north-queensland-cancer-fraud/12523136',
      context: 'The ABC reported on the Townsville cancer fundraising fraud and the court’s decision on 4 August 2020.',
    },
  },
  {
    slug: 'real-canberra',
    title: 'When the real charity disappeared',
    description: 'People seeking help in Canberra found several copies of a charity’s Facebook page. What happened to the real one?',
    duration: 80,
    topic: 'Scams',
    color: '#a4def7',
    keywords: 'St John’s Care Canberra ACT charity Facebook myGov Centrelink loans groceries food relief social media fake profiles',
    source: {
      publisher: 'ABC News',
      url: 'https://www.abc.net.au/news/2025-06-19/mygov-charity-payment-scam-meta-facebook-canberra-st-johns-care/105436962',
      context: 'The ABC spoke to St John’s Care in Canberra about the fake Facebook pages offering loans in a report published on 19 June 2025.',
    },
  },
];

export const youth: Episode[] = [
  {
    slug: 'youth-robux',
    title: 'Free Robux? Check before you sign in',
    description: 'Kai has one minute to claim free Robux. Can he spot the fake sign-in page before he gives away his Roblox password?',
    duration: 60,
    topic: 'Kids & teens',
    color: '#88dfde',
    keywords: 'Roblox free Robux generator scam fake login gaming account support',
  },
  {
    slug: 'youth-gaming',
    title: 'Keep it a secret? A gaming warning sign',
    description: 'A new teammate sends Riley a gift and asks to chat privately. See how Riley gets help from Dad.',
    duration: 45,
    topic: 'Kids & teens',
    color: '#ffc8a5',
    keywords: 'games online gaming private chat unsafe contact gifts secrets report block trusted adult',
  },
  {
    slug: 'youth-group-chat',
    title: 'What if the group chat turns on a friend?',
    description: 'Someone shares a recording to make fun of Mia. Zac finds a way to help his friend without spreading it further.',
    duration: 60,
    topic: 'Kids & teens',
    color: '#a3d5ff',
    keywords: 'group chat cyberbullying school support friend reporting eSafety',
  },
];

export const learnMore: Episode[] = [
  {
    slug: 'learn-more',
    title: 'Where can I learn more about online safety?',
    description: 'Listen to a real case, see how a scam call unfolds or join a free Be Connected presentation with a friend.',
    duration: 100,
    topic: 'Learn more',
    color: '#9ee4cf',
    keywords: 'Darknet Diaries Jack Rhysider podcast Scammer Payback John Hammond YouTube creators listen watch community get involved Be Connected eSafety Australian free webinar presentation',
  },
  {
    slug: 'australian-creators',
    title: 'Which Australian cyber safety shows can I try?',
    description: 'Try two Australian podcasts and a YouTube show about passwords, marketplace scams and data breaches.',
    duration: 80,
    topic: 'Learn more',
    color: '#ffc8a5',
    keywords: 'Australian creators Aussie podcasts cyber security cybersecurity Girls Talk Cyber Em Jules episode 33 Anatomy of a Scam Deb Knight Trevor Long CommBank Troy Hunt’s Weekly Update Have I Been Pwned online safety buying selling listen watch',
  },
];

export const isLearnMore = (episode: Episode) => episode.topic === 'Learn more';
export const isYouth = (episode: Episode) => episode.topic === 'Kids & teens';
export const videos: Episode[] = [...lessons, ...stories, ...youth, ...learnMore];

// Follow the closing lesson, independently of release order.
const followUps: Record<Slug, Slug> = {
  'password-safety': 'mfa',
  mfa: 'browser-safety',
  'browser-safety': 'password-vaults',
  'password-vaults': 'data-breach',
  'data-breach': 'phishing',
  phishing: 'caller',
  ai: 'caller',
  caller: 'help',
  help: 'scam-help',
  'how-ai-works': 'ai',
  'scam-help': 'caller',
  'breach-response': 'scam-help',
  'social-safety': 'phishing',
  'boat-invoice': 'footy-tickets',
  'footy-tickets': 'sim-swap',
  'sim-swap': 'mattress-sale',
  'mattress-sale': 'louise-facebook',
  'louise-facebook': 'adelaide-atm',
  'adelaide-atm': 'maggie-romance',
  'wallet-payments': 'website-check',
  'website-check': 'social-safety',
  'scams-australia': 'scam-help',
  'bank-callback': 'caller',
  'family-message': 'bank-callback',
  'mygov-warning': 'real-footscray',
  'payid-upgrade': 'unexpected-deposit',
  'unexpected-deposit': 'bank-callback',
  'app-permissions': 'safe-apps',
  'safe-apps': 'app-permissions',
  'device-safety': 'safe-apps',
  'maggie-romance': 'real-booking',
  'real-booking': 'real-broome',
  'real-broome': 'real-footscray',
  'real-footscray': 'real-concert',
  'real-concert': 'real-caravan',
  'real-caravan': 'real-payday',
  'real-payday': 'real-vote',
  'real-vote': 'real-rental',
  'real-rental': 'real-recovery',
  'real-recovery': 'real-julian',
  'real-julian': 'real-rewards',
  'real-rewards': 'real-sylvie',
  'real-sylvie': 'real-tipsy',
  'real-tipsy': 'real-flood',
  'real-flood': 'real-family',
  'real-family': 'real-appeal',
  'real-appeal': 'real-canberra',
  'real-canberra': 'scam-help',
  'youth-robux': 'youth-gaming',
  'youth-gaming': 'youth-group-chat',
  'youth-group-chat': 'social-safety',
  'learn-more': 'australian-creators',
  'australian-creators': 'footy-tickets',
};

export const recommendedVideo = (episode: Episode) =>
  videos.find(({ slug }) => slug === followUps[episode.slug])!;

export const featured = videos[0];
export const seriesFor = (episode: Episode): Episode[] =>
  isLearnMore(episode) ? learnMore : isYouth(episode) ? youth : episode.source ? stories : lessons;
export const episodeNumber = (episode: Episode) => seriesFor(episode).indexOf(episode) + 1;
export const episodeLabel = (episode: Episode) =>
  isLearnMore(episode) ? 'Learn more'
    : (isYouth(episode) ? 'Youth ' : episode.source ? 'Real Story ' : 'Episode ') + episodeNumber(episode);
export const getChapters = (episode: Episode) => chapters[episode.slug];
export const clock = (seconds: number) =>
  Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');

export const watchURL = (episode: Episode) => '?watch=' + episode.slug;

export function linkedVideo() {
  const params = new URLSearchParams(location.search);
  // Keep bookmarks to the original lessons useful.
  const old: Record<string, Slug> = {
    password: 'password-safety',
    browser: 'browser-safety',
    email: 'phishing',
    phishing: 'phishing',
  };
  const legacy = Object.keys(old).find((key) => params.has(key));
  const slug = params.get('watch') ?? (legacy && old[legacy]);
  return videos.find((v) => v.slug === slug);
}
