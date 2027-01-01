/* ============================================================
   HifzReview | مراجعة الحفظ — first version
   Change the values in this CONFIG block if you ever need to.
   ============================================================ */
const CONFIG = {
  SUPABASE_URL: 'https://jlrabnjzvouaywdngyfl.supabase.co',
  SUPABASE_KEY: 'sb_publishable_9UXn7lVrsU-TZLQeyd8z3g_zKyZdJo5',
  // revision gaps grow with each good revision: [turns gold after, turns red after] in days, by stage
  STAGES: [[4, 7], [10, 14], [21, 30], [45, 60]],
  MAX_RED: 5,                           // a student never sees more than this many red surahs at once (the rest stay gold)
  // Reciters: 'folder' is the folder name on everyayah.com. 'warsh' marks recitations in Warsh (the text on screen is Hafs).
  RECITERS: [
    { id: 'alafasy', folder: 'Alafasy_128kbps', en: 'Mishary Alafasy', ar: 'مشاري العفاسي' },
    { id: 'husary', folder: 'Husary_128kbps', en: 'Mahmoud Al-Husary (slow, for learning)', ar: 'محمود خليل الحصري (مرتّل، للتعلم)' },
    { id: 'basit', folder: 'Abdul_Basit_Murattal_192kbps', en: 'Abdul Basit Abdus-Samad', ar: 'عبد الباسط عبد الصمد' },
    { id: 'dosari', folder: 'Warsh/Warsh_Ibrahim_Aldosary_128kbps', en: 'Ibrahim Al-Dosari (Warsh)', ar: 'إبراهيم الدوسري (ورش)', warsh: true },
    { id: 'jazairy', folder: 'Warsh/Warsh_Yassin_Al_Jazaery_64kbps', en: 'Yassin Al-Jazairi (Warsh)', ar: 'ياسين الجزائري (ورش)', warsh: true },
  ],
  // Goals: students work through them in order. Each step is [surah] for the whole surah,
  // or [surah, fromAyah, toAyah] for a part (leave toAyah out for "until the end of the surah").
  MAX_PENDING: 5,             // recordings a student may have waiting for review at the same time
  GOALS: [
    { id: 'g1', en: 'From Al-Fatiha and An-Nas to Al-Qadr', ar: 'من الفاتحة والناس إلى القدر', steps: [
      [1], [114], [113], [112], [111], [110], [109], [108], [107], [106], [105], [104], [103], [102], [101], [100], [99],
      [98, 1, 6], [98, 7], [97],
    ] },
    { id: 'g2', en: "From Al-Alaq to Al-A'la", ar: 'من العلق إلى الأعلى', steps: [
      [96, 1, 8], [96, 9], [95], [94], [93],
      [92, 1, 10], [92, 11], [91, 1, 8], [91, 9], [90, 1, 10], [90, 11],
      [89, 1, 14], [89, 15, 22], [89, 23],
      [88, 1, 16], [88, 17], [87, 1, 7], [87, 8],
    ] },
  ],
  APP_NAME: { en: 'Huffaz', ar: 'حُفَّاظ' },
  CONTACT_EMAIL: 'contact@hifzreview.com',
  // Official logo files (optional). Upload each file to your GitHub repo, then write its path here, for example
  //   whatsapp: '/whatsapp.png'. Empty = the site shows a simple icon instead. A list [a, b] shows several logos.
  LOGOS: { instagram: '/instagram.png', whatsapp: '/logos/whatsapp.png', paypal: '/logos/paypal.jpg', wu: ['/logos/western-union-dark.png', '/logos/moneygram.png'], remitly: '/logos/remitly.jpg', bank: '/logos/attijariwafa.jpg' },
  GOOGLE_CLIENT: '673916930142-gch5ae2vtgurb1rgolk60u421itnv752.apps.googleusercontent.com',   // public: it lets Google show hifzreview.com on its login page
  GOOGLE_HOME: 'https://www.hifzreview.com',   // Google must have this address + /google in its list of redirect addresses
  GOOGLE_LOGIN: true,     // set to true after Google sign-in is set up in Supabase (shows the 'Continue with Google' button)
  INSTAGRAM: 'https://www.instagram.com/hifzreview/',          // your Instagram link, for example 'https://instagram.com/yourname' (empty = hidden)
  // Preview video on the home page. When your video is ready, paste its link here between the quotes:
  //   a YouTube embed link like 'https://www.youtube.com/embed/XXXXXXXXXXX'  or a file like '/preview.mp4'
  PREVIEW_VIDEO: '',
  // monthly plans (the prices students see)
  YEARLY_MONTHS: 12,      // 12 = no yearly offer. Set 10 to offer a yearly price of 10 months (2 months free)
  TRIAL_DAYS: 0,          // set e.g. 7 to show a free-trial line on the Plans page (0 = hidden)
  FAMILY_DISCOUNT: 0,     // set e.g. 15 to show a family-discount line (0 = hidden)
  PLANS: { silver: { mad: 200, eur: 20, usd: 20 }, gold: { mad: 400, eur: 40, usd: 40 } },
  // where students send money; leave a line empty to hide it
  PAY: {
    bankHolder: 'BOUIDAN MOHAMED', bankName: 'Attijari wafabank', bankRib: '007720000533430040035997',
    paypal: 'https://paypal.me/Mohamedbouidan',
    wuName: 'Mohamed Bouidan', wuCity: 'Tetouan',
    remitly: true,              // shows a note: send to the bank account above
    whatsapp: '+212670900955',
    phone: '0670900955',        // shown with the Remitly / Cash Plus receiver details
  },

  // Warsh text (King Fahd Glorious Quran Printing Complex data, pinned to one version so it never changes under us)
  WARSH_DATA_URL: 'https://cdn.jsdelivr.net/gh/thetruetruth/quran-data-kfgqpc@281dbbe8eed1370daa5a023b6cd81655cbfd6473/warsh/data/warshData_v10.json',   // shown on the privacy page: where people ask to delete their data
};

const LINK_ERROR = /[?&#]error(_code)?=/.test(location.search + location.hash);   // the email link had expired or was already used
const db = supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_KEY, {
  auth: { flowType: 'pkce' },   // safer reset links; each page has a real address like /surah/36
});

/* ---------------- translations ---------------- */
const I18N = {
  en: {
    surahs: 'Surahs', mine: 'My recordings', review: 'Review', login: 'Log in', signup: 'Sign up',
    logout: 'Log out', email: 'Email', password: 'Password', fullName: 'Full name',
    noAccount: "Don't have an account?", haveAccount: 'Already have an account?',
    search: 'Search a surah by name or number…', ayahs: 'ayahs', playAll: '▶ Play surah', stop: '■ Stop',
    play: '▶', record: '🎙 Start recording', stopRec: '■ Stop recording', rerecord: 'Record again',
    submit: 'Send to teacher', sending: 'Sending…', fromAyah: 'From ayah', toAyah: 'To ayah',
    recGo: 'Record', tipsTitle: 'Tips for memorizing',
    tip1h: 'Listen first', tip1: 'Hear the ayahs many times before you start memorizing.',
    tip2h: 'Use a Mushaf', tip2: 'Read from the same Mushaf every time.',
    tip3h: 'A little each day', tip3: '3 to 5 ayahs you keep beat a page you forget.',
    tip4h: 'Understand it', tip4: 'Knowing what the ayahs mean helps them stick.',
    tip5h: 'Write it down', tip5: 'Write from memory, then check it against the Mushaf.',
    sessionGone: 'Your login has expired. Please log in again (your recording is kept on this page).',
    recChange: 'Change', recLine1: 'You will record ayah {a}', recLineN: 'You will record ayahs {a}\u2013{b}',
    recordTitle: 'Record your memorization', recordHelp: 'Recite the ayahs on this page from memory, record yourself, then send it to your teacher.',
    pending: 'Waiting for review', approved: 'Approved ✓', retry: 'Try again',
    askGoalHead: 'Choose a surah', askGoalHelp: 'Pick the surah you would like to memorize. Your teacher will choose which ayahs to start with, and it will appear in your own surahs.', askGoalBtn: 'Ask my teacher', goalWaitTitle: 'Waiting for your teacher', goalWaitItem: 'Your teacher will choose the ayahs', goalReqTitle: 'Surah requests', goalReqSet: 'Set the ayahs', ayahsInSurah: 'Ayahs: {n}', goalReqInvalid: 'Please check the ayah numbers.', mkAyah: 'Ayah {a}', mkHint: 'To mark a mistake, tap a word. Tap a second word to mark a few words together.', mkRec: 'Record voice note', mkStop: 'Stop', mkAgain: 'Record again', mkAdd: 'Add mark', mkCancel: 'Cancel', mkList: 'Marked places: {n}', mkNoVoice: 'No voice note', mkTitle: 'Marked words', newTag: 'New review', mkHint3: 'Your teacher marked these words. Practise them again.', mkErr: 'The voice note could not be played. Please try again in a moment.', mkHint2: 'Words with a speaker icon have a voice note from your teacher. Tap one to listen.', mkHome: 'Your teacher marked {n} place(s) and left voice notes. Tap to listen.', recLockedTitle: 'Recording opens with your path', recLockedText: 'You can read and listen to every surah. To record this one, ask your teacher to add it to your path.', recAsk: 'Ask my teacher to add it', recAsked: 'Request sent. Your teacher will choose the ayahs for you.', recWaiting: 'Waiting for your teacher to choose the ayahs.', recAllowed: 'Ayahs open for recording: {r}', recNotOpen: 'These ayahs are not open for recording yet. Choose ayahs from the list above.', recLimit: 'You already have {n} recordings waiting for your teacher. Please wait for a review before sending more.', navCalls: 'My calls', callsRemain: 'calls remaining', callsNext: 'Next call', callsNextNone: 'No time set yet. Your teacher will arrange it with you.', callsHistory: 'History', callsUsed: 'Call done', callsAdded: '{n} calls added', callsNoHist: 'Nothing yet.', callsSave: 'Save call time', navCallTimes: 'Call times', ctLinkBad: 'The link must start with https://', ctMissing: 'Please run add-call-booking.sql in Supabase first.', ctZoom: 'Meeting link (Zoom, Google Meet\u2026)', ctZoomHelp: 'Students see this link only after they book a call.', ctSave: 'Save', ctAddHead: 'Add free times', ctAddHelp: 'Each call is 30 minutes. For example 17:00 to 19:00 makes 4 times. Use "Repeat" to add the same times for the next weeks.', ctDate: 'Date', ctFrom: 'From', ctTo: 'To', ctWeeks: 'Repeat for weeks', ctAdd: 'Add times', ctList: 'Upcoming times', ctOpen: 'Open', ctBookedBy: 'Booked by {n}', ctDel: 'Remove', ctConfirmDel: 'Remove this time? A booking on it will be cancelled.', ctNone: 'No times yet.', ctBad: 'Please check the date and the times.', bkHead: 'Book a call', bkHelp: 'Choose a free time. Times are shown in your own time zone. Each call is 30 minutes, online.', bkNone: 'No free times right now. Your teacher will add more soon.', bkConfirm: 'Book {t}?', bkTaken: 'That time was just taken. Please choose another.', bkYours: 'Your booked call', bkJoin: 'Join the call', bkCancel: 'Cancel booking', bkCancelConfirm: 'Cancel this booking?', bkLate: 'The call is less than 12 hours away. Please message your teacher to change it.', bkZoomNote: 'The call is online. Press the button at the time of the call.', bkNoCalls: 'You have no calls left, so booking is closed.', bkNoLink: 'Your teacher has not added the meeting link yet. Please message them.', submitted: 'Sent! Your teacher will review it soon.', teacherNote: "Teacher's note",
    approve: '✓ Approve', tryAgain: '↻ Ask to retry', note: 'Optional note for the student…',
    noRecordings: 'You have not sent any recordings yet.', noPending: 'Nothing here.',
    reloadNow: 'Reload the page',
    student: 'Student', loading: 'Loading…', errGeneric: 'Something went wrong. Please try again.',
    micDenied: 'Could not access the microphone. Please allow microphone access in your browser.',
    back: '← All surahs', completed: 'Completed', loginToRecord: 'Log in to record and send your memorization to a teacher.',
    checkEmail: 'Please check your email (and the spam folder) and press the link to confirm. Nothing after a few minutes? You may already have an account: log in, or use "Forgot password?".',
    heroTrust: 'For every age and level · Every recording is heard by a real teacher', sampleNote: 'Masha\u2019Allah, clear and steady. Keep going.', whyTitle: 'Reviewed by a real person', whyText: 'Apps can count mistakes, but a teacher hears how you recite. Every recording you send is listened to by a teacher, who approves it with a green check or tells you what to fix, so you always know where you stand.', faqTitle: 'Questions', faq1q: 'Who can join?', faq1a: 'Anyone, at any age and any level. Start with a short surah or a few ayahs.', faq2q: 'What do I need?', faq2a: 'A phone or computer with a microphone and an internet connection.', faq3q: 'Who can hear my recordings?', faq3a: 'Only you and your teacher. You can delete a recording before it is approved.', faq4q: 'What if I make a mistake?', faq4a: 'Your teacher marks it \u201cTry again\u201d with a note. Listen, then record it again.', chipAll: 'All', chipShort: 'Juz\u2019 Amma', chipPopular: 'Popular', navMap: 'My map', mapTitle: 'Your memorization map', mapIntro: 'Each tile is a surah you have memorized. Green is fresh. It fades to gold and then turns red when revision is due. Tap a tile to revise.', legFresh: 'Fresh', legAging: 'Revise soon', legDue: 'Due for revision', legNone: 'Not started', mapEmpty: 'Your map will light up as your teacher approves your recordings.', allFresh: 'Everything is fresh. Masha\u2019Allah!', dueCount: 'Surahs to revise: {n}', dueBanner: 'Time to revise ayahs {a}\u2013{b}. They were last approved {d} days ago. Record them again to turn them green.', stDue: 'Due revision', daysAgo: 'd ago', reciterLabel: 'Reciter', warshNote: 'This reciter reads in Warsh. The text on screen is in Hafs, so a few words may look different from what you hear.', reciterError: 'This recording could not be loaded. Try another reciter.', riwayaBtn: '{r} \u21c4', riwayaTitle: 'Choose the riwaya (recitation style)', riwayaHafs: 'Hafs', riwayaWarsh: 'Warsh', navHome: 'Home', navHow: 'How it works', menuLabel: 'Menu', featTitle: 'Built for serious memorizers', f1t: 'Hafs and Warsh', f1x: 'Study in the riwaya you know, with matching text and reciters.', f2t: 'A map of your memory', f2x: 'See at a glance what is fresh and what needs revision.', f3t: 'Notes from a real teacher', f3x: 'Approved, or \u201cTry again\u201d with a clear note on what to fix.', f4t: 'Private and simple', f4x: 'Only you and your teacher hear your recordings. Works on any phone.', ctaTitle: 'Ready to start memorizing?', ctaText: 'Create your account and send your first recording today.', footTagline: 'Memorize the Quran with a teacher who listens.', footExplore: 'Explore', footAbout: 'About', footContact: 'Contact us', rs1: 'Read the page', rs2: 'Record', rs3: 'Send', metaSurah: 'Read, listen to and memorize Surah {name} ({n} ayahs). Record yourself and get a teacher\u2019s green check.', notFoundTitle: 'Page not found', notFoundText: 'This page does not exist. It may have moved.', dashContinue: 'Continue with {name}', dashStart: 'Start with {name}', ringLabel: 'of the Quran', journeyTitle: 'Your memorization journey', inProgress: 'In progress', feedTitle: 'Latest from your teacher', feedNone: 'Your teacher\u2019s feedback will appear here after your first recording is reviewed.', feedAll: 'All my recordings', surahsDone: 'Steps completed on your path: {n}', tabRec: 'Recordings', closeLabel: 'Close', deleteRec: 'Delete', confirmDelete: 'Delete this recording? This cannot be undone.', pendingTab: 'To review', doneTab: 'Reviewed', studentsTab: 'Students', noStudents: 'No students yet.', allStudents: 'All students', stApproved: 'Ayahs approved', stPending: 'To review', stLast: 'Last recording', stNone: 'No recordings yet', stRecordings: 'All recordings', openSurah: 'Open surah', ayahRange: 'Ayahs',
    notTeacher: 'This page is for teachers only.', passMin: 'Password must be at least 8 characters.',
    footer: 'Quran text and translation: alquran.cloud · Warsh text: King Fahd Glorious Quran Printing Complex · Recitations via everyayah.com',
    verified: 'Teacher-verified',
    forgot: 'Forgot password?', forgotTitle: 'Reset your password',
    forgotHelp: "Enter your email and we'll send you a link to choose a new password.",
    sendLink: 'Send reset link', backToLogin: '← Back to log in',
    resetSent: 'We have sent you a link to choose a new password. Please check your email (and your spam folder).',
    resetTitle: 'Choose a new password', newPassword: 'New password', savePassword: 'Save password',
    passUpdated: 'Your password has been updated.',
    resetInvalid: 'This link is invalid or has expired. Please request a new one (open it in the same browser you used to request it).',
    showPass: 'Show password', hidePass: 'Hide password',
    privacy: 'Privacy Policy', agreePre: 'By creating an account you agree to our', bkpTitle: 'Backup', bkpText: 'Save a copy of everything on the site (students, recordings list, payments, stages, calls and notes) to your computer. Do this once a week and keep the file somewhere safe. It contains private data, so never share it.', bkpBtn: 'Download backup', bkpCsv: 'Students list (Excel)', bkpBusy: 'Preparing\u2026', bkpDone: 'Done. The file was saved to your Downloads.', bkpNote: 'The audio files are not inside this file. They stay safe in the site\u2019s private storage.', bkpErr: 'Could not read some data: ', famTitle: 'Who is practicing?', famSub: 'Choose a student to continue.', famAdd: 'Add a child', famNameLbl: 'Child\u2019s name', famAddBtn: 'Add child', famAdding: 'Adding\u2026', famPrice: 'Each child has their own plan and payment. Two children means two payments.', famSwitch: 'Switch student', famCard: 'Family', famCardSub: 'Everyone who uses this login. Open a profile to practice or to pay for that child.', famMain: 'Main account', famCurrent: 'Open now', famOpen: 'Open', famNoPlan: 'No plan yet', famManaged: 'This profile is managed from the parent\u2019s login.', famLimit: 'You can add up to 4 children.', famErr: 'Could not add the child. Please try again.', famSwitchErr: 'Could not switch. Please log in again with the parent email.', famDelFirst: 'To delete this account, first delete each child profile: tap “Switch student”, open the child’s profile, and delete it at the bottom of that page. Their recordings are removed with them. Then come back here to delete the main account.', famDelType: 'Type this child\u2019s name to confirm', famFor: 'Paying for {name}', famTag: 'Family', famOf: 'Family of {name}', famPlans: 'More than one child? One login, one profile for each child. Every child has their own plan and payment.', qq19: 'Can I register more than one child with one email?', qa19: 'Yes. Log in with your email, open Profile and tap “Add a child”. Each child gets their own profile with separate recordings, path and plan, and you choose who is practicing each time you log in. Every child needs their own plan, so two children means two payments.',  terms: 'Terms of Use', agreeAnd: 'and', agreeMinor: 'If you are under 18, a parent or guardian must create or approve the account.',
    darkMode: 'Switch to dark mode', lightMode: 'Switch to light mode', allSurahs: 'All surahs',
    greeting: 'Assalamu alaykum',
    progressLine: 'You have memorized {a} ayahs, approved by your teacher. Well done.',
    progressNone: 'Pick a surah and record your first ayah.',
    heroTitle: 'Memorize with a teacher listening.',
    heroText: 'Record the ayahs you have memorized. A teacher listens and approves them with a green check.',
    sampleRef: 'Surah Al-Ikhlas, ayah 1', sampleOk: 'Approved by your teacher',
    step1Title: 'Listen and read', step1Text: 'Follow the text while the reciter recites each ayah.',
    step2Title: 'Record yourself', step2Text: 'Say the ayahs you memorized and send the recording.',
    step3Title: 'Get the green check', step3Text: 'A teacher reviews it and approves each ayah, or tells you what to fix.',
    previewTitle: 'A quick look inside', navGoals: 'My path', goalLabel: 'Stage {n} of {m}', goalLocked: 'Opens after stage {n}', goalDone: 'Stage complete', goalAllDone: 'You finished every stage, Masha’Allah! New stages are coming soon.', goalStepsN: '{n} steps', goalsIntro: 'Follow your progress through the whole Quran, part by part, and move through your path one stage at a time.', goalNext: 'Next step', creditsLink: 'Credits', contactTitle: 'Contact us', contactSub: 'Questions about the site, your plan, or your recordings? Write to us.', cWhats: 'Chat on WhatsApp', cEmail: 'Send an email', cName: 'Your name', cEmailF: 'Your email', cMsg: 'Your message', cSend: 'Send message', cSent: 'Thank you. Your message was sent and we will reply by email.', cErr: 'The message could not be sent. Please try again, or write to us on WhatsApp.', cFill: 'Please fill in your name, a valid email and your message.', cReply: 'We usually reply within a day.', cQuick: 'Quick answers are on the Questions page.', cInsta: 'Follow us on Instagram', cWait: 'Please wait a little before sending another message.', helperTitle: 'Need help?', helperHi: 'Hi, how can I help you?', helperBack: 'Back', helperMore: 'More questions', helperAria: 'Open help', helperClose: 'Close', hq1: 'How much does it cost?', hq2: 'How do I pay?', hq3: 'How does recording work?', hq4: 'What is the weekly call?', hq5: 'Does it work on my phone?', hq6: 'Can I cancel?', callsTitle: 'Your weekly calls', callsLeft: '{n} remaining', callsNone: 'No calls left. Your next ones come with your next Gold payment.', callsHelp: 'Book a free time below, or message your teacher.', callsBook: 'Message your teacher', callsMsg: 'Hello, I would like to arrange my call.', callDone: 'Call done', callPlus: '+1 call', callsN: 'Calls: {n}', qg0: 'Getting started', qg1: 'Recording and review', qg2: 'Plans and payment', qg3: 'Privacy', qq1: 'What is Huffaz?', qa1: 'A website where you read a surah, listen to its recitation, record yourself reciting from memory, and a real teacher listens to your recording and sends you a review.', qq2: 'Who is it for?', qa2: 'Children, teenagers and adults, from complete beginners to people revising what they already know. You choose your own pace.', qq3: 'Do I need to read Arabic?', qa3: 'It helps, but you can start by listening and repeating. The text and the recitation are side by side, and an English translation is shown too. A printed mushaf is also fine for memorizing.', qq4: 'Can a parent sign up for a child?', qa4: 'Yes. Create the account with your own email, choose the path for your child, and let them record. You will get the review emails.', qq5: 'How does recording work?', qa5: 'Open a surah, press record, recite from memory, and send. You can listen back and delete the recording before you send it. Each recording covers the page you are on.', qq6: 'What if I make mistakes?', qa6: 'Send it anyway. The teacher listens to the whole recording, and the review tells you what to fix. Mistakes are part of memorizing.', qq7: 'How will I know my recording was reviewed?', qa7: 'You get an email, and the result appears on the site: a green check if it is memorized, or a note and a request to try again.', qq8: 'What do the colors mean?', qa8: 'Green means memorized, yellow means almost there, and white means not started yet. On your map, a memorized surah turns gold and then red when it is time to revise it.', qq9: 'Which recitations are available?', qa9: 'Hafs and Warsh, each with a choice of reciters. You can switch from the Menu at the top.', qq10: 'Does it work on my phone?', qa10: 'Yes, on any phone, tablet or computer with a browser. Allow the microphone when your browser asks.', qq11: 'How do I keep what I have memorized?', qa11: 'The site shows you when a surah is due for revision: first after about a week, then after longer and longer gaps, so what you memorized stays with you.', qq12: 'How much does it cost?', qa12: 'Silver is $20 per month and Gold is $40 per month. You pay month by month.', qq13: 'What is the difference between Silver and Gold?', qa13: 'Both include listening, recording and teacher review. Gold adds a 30-minute call with your teacher every week to revise what you have memorized.', qq14: 'How do I pay?', qa14: 'By bank transfer, PayPal, Western Union / MoneyGram or Remitly. After you pay, press “I have paid” and your account opens once the payment is confirmed.', qq15: 'Can I cancel?', qa15: 'Yes. Nothing renews by itself, so you simply do not pay for the next month.', qq16: 'Who can hear my recordings?', qa16: 'Only you and your teacher. Recordings are private and are never shown to other students.', qq17: 'Can I ask to delete my recordings or my account?', qa17: 'Yes. Open your Profile and press “Delete my account” at the bottom of the page, or write to us and we will do it for you.', qq18: 'Can I add Huffaz to my phone\u2019s home screen?', qa18: 'Yes, so it opens like an app. On iPhone, open the site in Safari, tap the Share button, scroll down the list, then tap \u201cAdd to Home Screen\u201d. On Android, open it in Chrome, tap the three dots, then \u201cAdd to Home screen\u201d or \u201cInstall app\u201d.', qCta: 'Still have a question? Ask me directly.', seeAllQ: 'See all questions', qTitle: 'Questions people ask', monthNote: 'Pay month by month. No contract, cancel any time.', plansTitle: 'Choose how you want to memorize', plansSub: 'Every recording is heard by a real teacher. Pick the plan that fits you.', billMonthly: 'Monthly', billYearly: 'Yearly', yearSave: '{n} months free', perYear: 'per year', permonthEq: '{p} per month', getPlan: 'Get {plan}', bestValue: 'With a weekly call', cmpTitle: 'What is in each plan', cmpFree: 'Not included', cf1: 'Listen to every surah, Hafs and Warsh', cf2: 'Record yourself as often as you like', cf3: 'Teacher review with notes or a green check', cf4: 'Path and progress map', cf5: 'Email when your recording is reviewed', cf6: 'A 30-minute call with your teacher every week', plansPayTitle: 'How you pay', plansPayNote: 'Your account opens as soon as your payment is confirmed. You get an email when it is active.', planQTitle: 'Questions about plans', pq1: 'Can I cancel?', pa1: 'Yes. You pay month by month and nothing renews by itself. Just do not pay for the next month.', pq2: 'What if I miss a month?', pa2: 'Your access pauses on the due date. Your recordings and progress stay saved, and everything comes back as soon as you pay.', pq3: 'Can I switch from Silver to Gold?', pa3: 'Yes, any time. Message me on WhatsApp and your next payment will be at the new plan’s price.', pq4: 'How fast does my account open after I pay?', pa4: 'Usually the same day, once I see your payment. You will get an email as soon as it is active.', pq5: 'How does the weekly call work in Gold?', pa5: 'We talk for 30 minutes each week at a time we agree on together, and revise what you have memorized.', askWa: 'Not sure which plan? Ask me on WhatsApp', trialLine: 'Free trial: {n} days to try the site before you pay.', familyLine: 'Family discount: {n}% off for each extra student in the same family. Ask me on WhatsApp.', seeAllPlans: 'Compare all plans', payTerm: 'Billing', payAmount: 'Amount to send', payYear: 'Confirm +1 year', plansMeta: 'Plans and prices for memorizing the Quran with a teacher who listens to every recording.', backTo: '\u2190 Back', ayahsRange: 'ayahs {a}\u2013{b}', tabProg: 'In progress', addedByMe: 'Added by me', contTitle: 'Next for you', emptyTab: 'Nothing here yet.', vSurahs: 'Surahs', vJuz: 'Juz’', vHizb: 'Hizb', chipGoal: 'Stage {n}', juzN: 'Juz’ {n}', hizbN: 'Hizb {n}', startsAt: 'Starts at', meccan: 'Meccan', medinan: 'Medinan', prevS: 'Previous', nextS: 'Next', nothingFound: 'Nothing found.', inJuzN: 'Juz’ {n}', howTitle2: 'How it works', howSub: 'From your first surah to a green check, step by step.', howMore: 'See the full guide', hw1t: 'Follow your path', hw1p: 'Your teacher prepares your path stage by stage, and the next step opens when you finish the one before. You can also ask your teacher to add a surah of your own, and your teacher chooses the ayahs for you.', hw2t: 'Listen and read', hw2p: 'Open a surah, read the text and listen to a reciter. Choose Hafs or Warsh and the voice you like, then play one ayah at a time or the whole surah.', hw3t: 'Memorize', hw3p: 'Memorize on the website with the text and the audio, or with your own mushaf. Repeat each ayah until it feels easy.', hw4t: 'Record yourself from memory', hw4p: 'Press record and recite by heart. You can record the step you are on, and anything you already memorized. Up to 5 recordings can wait for review. Don’t worry about mistakes: your teacher listens to everything, and that is how you improve.', hw5t: 'Your teacher reviews', hw5p: 'Your teacher listens to your recording. You get either a green check, or a note about what to fix so you can try again. Your teacher can also tap the exact word you missed and record a short voice note that shows how to say it.', hw6t: 'What the colors mean', hw6p: 'Your progress is shown with three colors, on every surah and every stage.', hwGreen: 'Memorized', hwGreenP: 'Your teacher approved it.', hwYellow: 'Almost there', hwYellowP: 'You started, and it needs a little more work.', hwWhite: 'Not started', hwWhiteP: 'Nothing recorded yet.', hw7t: 'A weekly call with your teacher', hw7p: 'With the Gold plan, you get a 30-minute call every week. Book a free time on the site and join with one tap. You and your teacher revise what you have memorized together, and your teacher marks each surah as revised.', hwGoldTag: 'Gold plan', hwGoodT: 'Good to know', hwg1t: 'Email updates', hwg1p: 'You get an email whenever your teacher reviews a recording.', hwg2t: 'Private recordings', hwg2p: 'Only you and your teacher can hear your recordings.', hwg3t: 'Revision', hwg3p: 'A memorized surah turns gold and then red when it is time to revise. Record it again and your teacher approves it. Each good revision makes the next gap longer: first about a week, later a month or more.', hwg4t: 'Recording tips', hwg4p: 'Use a quiet room, keep the phone close, and recite at your normal pace.', hwg5t: 'More than one child?', hwg5p: 'Add each child from your Profile. You log in once and choose who is practicing. Every child has their own plan and payment.', hwg6t: 'Use it like an app', hwg6p: 'Add Huffaz to your phone\u2019s home screen from your browser\u2019s Share or menu button.', hwStart: 'Get started', hwGoals: 'Go to my path', menuTop: 'Menu', menuBilling: 'Plan & billing', menuPlans: 'Plans & prices', contactLbl: 'Contact us', darkLabel: 'Dark mode', shareSite: 'Share the site', shareCopied: 'Link copied', pauseAll: '\u23f8 Pause', resumeAll: '\u25b6 Resume', authWait: 'Please wait one minute before trying again. If you already signed up, check your email (and spam folder) for the confirmation link, then log in.', authBad: 'Wrong email or password. Please check them and try again, or use "Forgot password?".', authUnconf: 'Please confirm your email first. Check your inbox and spam folder for the link.', remitlyNote: 'In Remitly choose cash pickup at Cash Plus (Morocco) and use the receiver details below.', copy: 'Copy', copied: 'Copied',
    priceTitle: 'Simple monthly plans', priceSub: 'Every recording is heard by a real teacher. Cancel any time.', navPlans: 'Plans', pf1: 'Listen to every surah, Hafs and Warsh', pf2: 'Record yourself and get your teacher\u2019s review', pf3: 'Path and progress tracking', pf4: 'A 30-minute call with your teacher every week', popular: 'Includes weekly call', choosePlan: 'Get started',
    navPay: 'Subscription', payTitle: 'Your subscription', payActive: 'Active until {d}', payNone: 'Your subscription is not active. Choose a plan and pay to start learning.', payPlan: 'Plan',
    silver: 'Silver', gold: 'Gold', silverText: 'Full access: listen, record, and get your teacher\u2019s review.', goldText: 'Everything in Silver, plus a 30-minute call with your teacher every week.', perMonth: 'per month',
    payHow: 'How to pay', navBuilder: 'Build the path', gbAtLabel: 'Add at', gbAtEnd: 'At the end', gbAtStart: 'At the start', gbAtAfter: 'After step {n}', gbAddWhole: 'Add the whole surah', gbAddAfter: 'Add after', gbEditRange: 'Edit ayahs', gbFrom: 'From ayah', gbTo: 'To ayah', gbRangeBad: 'Check the numbers: "from" cannot be higher than "to", and "to" cannot pass the last ayah of the surah.', grpProgress: '{a} of {b} done', gbJoin: 'Same step as above', gbSplitOff: 'Make a separate step', gbJoined: 'Same step as the one above', gbStageWord: 'Stage', jnWord: 'Journey', jnNew: '+ New journey', jnAddStage: '+ New stage in this journey', jnMove: 'Move to a journey…', jnNone: 'Not in a journey', jnLooseHead: 'Stages not in a journey yet', jnLooseHelp: 'Put them in a journey so the path stays easy to read.', jnGroupAll: 'Put these stages in a new journey', jnConfirmDel: 'Delete this journey? Its stages stay in your list, without a journey.', jnMissing: 'Journeys need one more step: run add-journeys.sql in Supabase (SQL Editor), then reload this page.', jnStageCount: 'Stages: {n}', jnStagesN: '{a} of {b} stages', jnLocked: 'Opens after journey {n}', jnDone: 'Journey complete', jnRename: 'Rename', jnEmpty: 'No stages in this journey yet.', gbRestoreText: 'The first stages that came with the site are not in your list. You can bring them back. They will be placed first, and your own stages stay after them.', gbRestore: 'Bring back the built-in stages', gbTitle: 'Path builder', gbIntro: 'Build the path your students follow. A path has journeys, a journey groups stages, a stage is a list of steps, and a step is a whole surah or part of one.', gbMissing: 'The stages table does not exist yet. Run add-goals-table.sql in Supabase (SQL Editor), then reload this page.', gbBuiltin: 'Students currently see the built-in stages. Copy them here to edit them.', gbCopy: 'Copy the built-in stages here', gbNew: '+ New stage', gbSteps: 'Steps: {n}', gbEdit: 'Edit', gbConfirmDel: 'Delete this stage? Students will no longer see it.', gbEditTitle: 'Edit stage', gbTitleEn: 'Title in English', gbTitleAr: 'Title in Arabic', gbStepsHead: 'Steps', gbNoSteps: 'No steps yet. Add a surah below.', gbAddHead: 'Add steps from a surah', gbSplit: 'Open surah', gbSplitHelp: 'Tap between two ayahs to cut there. Each piece becomes one step. The green label shows where a new section of the surah starts.', gbHafsNote: 'Ayah numbers follow the Hafs text.', gbMin: 'Fewest ayahs', gbMax: 'Most ayahs', gbSuggest: 'Suggest cuts', gbNoCuts: 'Whole surah as one step', gbAddSteps: 'Add these steps to the stage', gbStepN: 'Step {n}', gbAyahsN: 'Ayahs: {n}', gbWordsN: 'Words: {n}', gbLong: 'Long', gbShort: 'Short', gbSection: 'New section', gbCutHere: 'Cut here', wholeSurah2: 'Whole surah', goalsHeroSub: 'You are working on Hizb {n}. Take it one ayah at a time.', gcTeacherT: 'My path from my teacher', gcTeacherP: 'Your path, step by step, chosen by your teacher.', gcMineT: 'My own surahs', gcMineP: 'Surahs you choose to memorize yourself.', gcMineN: '{n} surahs', gcMineNone: 'Add your first surah', tgIntro: 'One stage at a time. Your next surah is highlighted.', tgNext: 'Next', tgLockTip: 'Finish the surahs before this one first.', tgContinue: 'Continue', juzTitle: 'Your 30 parts (Juz)', juzN: 'Juz {n}', juzDone: '{n} parts completed. Keep going, one ayah at a time.', juzNone: 'Each part fills up as your teacher approves your ayahs. Every ayah counts.', teacherGoals: 'Your teacher’s path', goalCount: '{a} of {b} steps done', ringAyahs: 'ayahs', ringBegin: 'Bismillah', ringBeginSub: 'start today', gentleLabel: 'A gentle reminder', todayTitle: 'Today', todayOpen: 'Open', todayView: 'View', todayWait1: '1 recording is waiting for your teacher', todayWaitN: '{n} recordings are waiting for your teacher', todayGoals: 'See my whole path', weekLine: 'This week: {a} sent, {b} approved', weekNone: 'No recordings sent this week yet. One short recitation is enough to start.', streakN: '{n}-day streak', streakTip: 'Days in a row with a recording sent', profEdit: 'Edit', profPhone: 'Phone number', profPhoneNone: 'Not added', profPhoneHint: 'Optional. Only your teacher can see it. Use the international format, for example +212 6XX XXX XXX.', profPhoneBad: 'Please enter a valid phone number.', profTitle: 'My profile', profTeacher: 'Teacher', profName: 'Full name', profSave: 'Save', profSaved: 'Saved.', profEmail: 'Email', profPass: 'Password', profPassText: 'We will email you a link to choose a new password.', profPassBtn: 'Email me the link', profSub: 'Subscription', profSubNone: 'No active plan.', profSubGo: 'Manage subscription', profPrefs: 'Preferences', profLang: 'Language', profOn: 'On', profOff: 'Off', profDelT: 'Delete my account', profDelText: 'This permanently deletes your account, your recordings and your payment history. It cannot be undone.', profDelBtn: 'Delete my account', profDelType: 'Type your email to confirm', profDelYes: 'Yes, delete everything', profCancel: 'Cancel', payRenewOpen: 'Renew or change my plan', pwDoneTitle: 'Password updated', pwDoneText: 'Your new password is saved and you are logged in.', confTitle: 'Email confirmed', confTextIn: 'Your account is ready. Choose a plan to start reciting with your teacher.', confTextOut: 'Your email is confirmed. Log in to continue.', confPlan: 'Choose a plan', confHome: 'Go to my account', confNote: 'Your account opens as soon as your payment is confirmed.', authVerseTr: 'And recite the Quran with measured recitation.', authVerseRef: 'Al-Muzzammil \u00b7 73:4', passConfirm: 'Confirm password', passMismatch: 'The two passwords do not match.', authSideTL: 'Welcome back', authSidePL: 'Your teacher is listening. Pick up where you left off.', authSideTS: 'Start your journey', authSidePS: 'Create your account, then choose a plan to begin.', authPt1: 'Listen to every surah recited', authPt2: 'Record yourself any time', authPt3: 'A real teacher reviews each recording', authGoogle: 'Continue with Google', authOr: 'or', signingIn: 'Signing in\u2026', creating: 'Creating your account\u2026', errName: 'Please enter your full name.', errEmail: 'Please enter a valid email address.', passHint: 'At least 8 characters.', teachPayN: '{n} payment(s) waiting for confirmation', teachPayBtn: 'Open payments', crIntro: 'The Quran and the tools behind Huffaz come from the work of others. Thank you to everyone who made them available.', crTextT: 'Quran text (Hafs)', crTextD: 'The Arabic text, and the English translation by Saheeh International, through the Al Quran Cloud service.', crWarshT: 'Warsh text', crWarshD: 'The Warsh text and its font come from the King Fahd Glorious Quran Printing Complex.', crAudioT: 'Recitations', crAudioD: 'The audio recitations.', crFontsT: 'Fonts', crFontsD: 'Amiri, Scheherazade New, Cairo, Tajawal and IBM Plex Sans Arabic, through Google Fonts, under open licenses.', crAccT: 'Found a mistake?', crAcc: 'We show the text as these sources publish it. If you notice a wrong letter, word or sound, tell us and we will check it.', crReport: 'Report a mistake', crNoteT: 'A word from your teacher', crNote: 'Huffaz started in my own class. I wanted every student to be heard, not only to read. I listen to every recording myself. Thank you for trusting me with your recitation.', crSign: 'Mohamed Bouidan, teacher', proofLabel: 'Screenshot of your payment',  proofReq: 'Please add a screenshot of your payment so your teacher can confirm it.', proofChoose: 'Choose a photo', proofNone: 'No photo chosen', proofHint: 'A photo or screenshot of the receipt helps us confirm faster.', proofErr: 'We could not upload the image. Please try a smaller one, or send it to us on WhatsApp.', proofView: 'View proof', payStep1: 'Choose your plan', payStep2: 'Pay', payStep3: 'Tell us you paid', tabBank: 'Attijari wafabank', tabPaypal: 'PayPal', tabWu: 'Western Union', tabRemitly: 'Remitly', payToSend: 'Amount to send', payNameTip: 'Write your full name in the transfer so we can find it.', payOpenPaypal: 'Open PayPal', payMethodIs: 'Payment method', daysLeft: '{n} days left', payRenewNote: 'Pay again before the end date to keep your access.', mBank: 'Bank transfer', mPaypal: 'PayPal (cards accepted)', mWu: 'Western Union / MoneyGram', wuPhone: 'Phone', mRemitly: 'Remitly (Cash Plus)', bankHolder: 'Account holder', bankName: 'Bank', bankRib: 'RIB', wuName: 'Receiver name', wuCity: 'City',
    payAfterT: 'After you pay', payAfter: 'Tell us here so your teacher can activate your plan.', payMethod: 'How did you pay?', payRef: 'Reference or sender name (optional)', payDone: 'I have paid', paySent: 'Thank you! Your teacher will activate your plan soon.', payHistory: 'Your payments',
    payWait: 'Waiting for confirmation', payOk: 'Confirmed', payNo: 'Not found', payContact: 'Questions? Contact us on WhatsApp', payThanks: 'Thank you! We received your payment notice and your screenshot. Your account opens as soon as the payment is confirmed. You will get an email.', waitCount: 'Please wait {n} seconds before trying again.', finalStep: 'Full recitation', gbFinal: 'Final step: the whole surah in one recording', tgMore: 'More stages appear here as you complete each one.', stuMapTitle: 'Memorization map', stuTabOv: 'Overview', stuTabRec: 'Recordings', stuTabPlan: 'Plan', stuSearch: 'Search by name, email or phone', fAll: 'All', fReview: 'Needs review', fDue: 'Due for revision', fGold: 'Gold', fSilver: 'Silver', fIdle: 'Inactive 7 days', stuSurahs: 'Surahs', stuStreak: 'Day streak', stuJoined: 'Joined', stuEmail: 'Email', stuRecent: 'Latest recordings', stuMapEmpty: 'No approved surahs yet.', stuPlanNone: 'No active plan.', stuCalls: 'Calls left', stuNextCall: 'Next call', stuNotes: 'Private notes', stuNotesHelp: 'Only teachers can see this. The student never does.', stuNotesSave: 'Save notes', stuSaved: 'Saved', stuNotesMissing: 'Could not save. Run add-student-notes.sql in Supabase first.', stuNoMatch: 'No student matches.', againBanner: 'Your teacher asked you to revise this whole surah again. Record it once more.', revBadge: 'Revision', rvTitle: 'Revision', rvPick: 'Tap a surah on the map to mark its revision.', rvOk: 'Revised \u2713', rvAgain: 'Needs more revision', rvNow: 'Marked revised', rvNowAgain: 'Marked as needing more revision', rvMissing: 'Could not save. Run add-revision.sql in Supabase first.', mapReviseHint: 'Tap a red or gold surah, then record it again to revise it.', hwMapT: 'Your memorization map', hwMapP: 'Every surah you have memorized appears on your map. It stays green while it is fresh, turns gold when it is time to revise, and red when it is overdue. Tap a gold or red surah and record it again to revise it, and your teacher approves it. Silver and Gold students revise the same way.', gh10: 'Marking words with a voice note', gp10: 'Before you decide, tap a word in the text where the student made a mistake. Tap a second word to mark a range. Press Record voice note, say how it should be read, then press Add mark. The student taps the marked word and hears you.', gh11: 'Call times (Gold)', gp11: 'Open Call times. Paste your meeting link once; it must start with https://. Then add free times: choose the day, the hours, and how many weeks to repeat. Students book from the site, and a red number shows new bookings. After a call, press Call done on that time, and one call is taken off the student.', gh12: 'Zoom waiting room', gp12: 'Turn on the waiting room in your Zoom settings, so only the student whose time it is can join.', payOnlyOne: 'You already have a payment waiting for confirmation.',
    tabPay: 'Payments', payReqs: 'Waiting for confirmation', payNoReqs: 'No payments waiting.', payAll: 'All students', payConfirm: 'Confirm +1 month', payReject: 'Reject', payExpired: 'Expired', payNoPlan: 'No plan', payPlus: '+1 month', payUntil: 'until',
    gh9: 'Payments', gp9: 'When a student says they paid, open Review, then Payments. Check your account, then press Confirm +1 month. To add a month yourself, press Manage next to the student, choose the plan, and say how they paid (or Free). The students at the top of the list need your attention: their plan ended or ends soon. When a month ends, the student is locked out until you confirm the next payment.',
    welcomeTitle: 'Welcome! Here is how it works', w1: 'Open a surah and listen to the recitation.', w2: 'Recite from memory and record yourself.', w3: 'Your teacher listens and marks it green when it is memorized.', welcomeClose: 'Got it', navGuide: 'Teacher guide', guideTitle: 'Teacher guide', guideIntro: 'A short guide to reviewing your students.',
    gh1: 'Reviewing a recording', gp1: 'Open Review. Under “Waiting for review” you will see each new recording, and a red number on Review shows how many are waiting. Listen to it, then choose one button.',
    gh2: 'Approve', gp2: 'The ayahs the student recorded turn green for them. Use it when the recitation was correct.',
    gh3: 'Approve whole step', gp3: 'This button appears when the recording is only part of a step in the stage. One click marks the whole step as memorized, which is useful when a student already knows the surah and only records it.',
    gh4: 'Ask to retry', gp4: 'Write a short note, then press the button. The student sees your note on their home page and in My recordings, and records again.',
    gh5: 'Notes', gp5: 'A note is optional. The student sees it under the recording in My recordings.',
    gh6: 'Your students', gp6: 'Open the Students tab to see everyone. Search by name, or use the filters to show who needs review, is due for revision, is Gold or Silver, or has been inactive for 7 days. Tap a student to open their profile: key numbers, their memorization map, recordings, plan, and private notes that students never see.',
    gh7: 'Path and colors', gp7: 'Stages open one after the other, and a student sees the stages they finished and the one they are on. A surah split into steps ends with a Full recitation step. Create and edit stages in Build the path. When a student asks for a surah of their own, a request appears in Review, and you choose the ayahs.',
    gh8: 'Revision', gp8: 'A memorized surah turns gold, then red, when it is time to revise. The gaps grow with each good revision: first about 4 and 7 days, then 10 and 14, then 21 and 30, then 45 and 60. The student records it again and you approve it. After a call, open the student’s profile, tap the surah on the map, and press “Revised ✓” or “Needs more revision”. A student never sees more than 5 red surahs at once.', celebTitle: 'Masha\u2019Allah!', celebOne: 'You memorized {name}.', celebMany: 'You memorized {n} new steps.', celebClose: 'Continue', tajOn: 'Tajweed colors', tajGuide: 'Color guide', tajNote: 'Tajweed colors are shown for the Hafs text only.',
    tj_g: 'Ghunnah', tj_f: 'Ikhfa', tj_c: 'Ikhfa shafawi', tj_i: 'Iqlab', tj_w: 'Idgham shafawi', tj_a: 'Idgham with ghunnah', tj_u: 'Idgham without ghunnah', tj_d: 'Idgham of similar or close letters',
    tj_q: 'Qalqalah', tj_n: 'Madd, normal (2 counts)', tj_p: 'Madd, permissible (2, 4 or 6)', tj_m: 'Madd, necessary (6 counts)', tj_o: 'Madd, obligatory (4 or 5)', tj_h: 'Letters that are not pronounced',
    myGoalsTitle: 'My own surahs', myGoalsHelp: 'Want to memorize a surah that is not in your teacher’s path? Add it here and track it the same way.',
    myGoalsNone: 'Nothing here yet.', addGoal: 'Add surah', removeGoal: 'Remove', addToGoals: '+ Add to my surahs', inMyGoals: 'In my surahs ✓', wholeOrRange: 'Leave empty for the whole surah', approveWhole: '\u2713 Approve whole step', approveWholeHelp: 'Approve and mark the whole step as memorized, even though the recording covers only part of it', wholeSurah: 'Whole range of this step', teachHeroNone: 'No recordings are waiting. You are all caught up.', teachHeroN: '{n} recording(s) are waiting for your review.', reviewBtn: 'Review recordings', goalShow: 'Show surahs', stMemorized: 'Memorized', stAlmost: 'Almost there', seeGoal: 'See all steps', partAyahs: 'Ayahs {a}\u2013{b}', previewSoon: 'A short video showing each step is coming soon.', browse: 'Browse surahs', riwayaMenu: 'Recitation', loginShort: 'Log in', askErr: 'The request was not sent. You may already have several requests waiting. Please try again later.', recReplace: 'You have a recording that is not sent yet. Record a new one instead?', confBadT: 'This link no longer works', confBadP: 'It has expired or was already used. Your email may already be confirmed, so try to log in first. If that does not work, sign up again to get a new link.', playAyah: 'Play ayah {a}',
  },
  ar: {
    surahs: 'السور', mine: 'تسجيلاتي', review: 'المراجعة', login: 'تسجيل الدخول', signup: 'إنشاء حساب',
    logout: 'تسجيل الخروج', email: 'البريد الإلكتروني', password: 'كلمة المرور', fullName: 'الاسم الكامل',
    noAccount: 'ليس لديك حساب؟', haveAccount: 'لديك حساب بالفعل؟',
    search: 'ابحث عن سورة بالاسم أو الرقم…', ayahs: 'آية', playAll: '▶ استماع للسورة', stop: '■ إيقاف',
    play: '▶', record: '🎙 ابدأ التسجيل', stopRec: '■ إيقاف التسجيل', rerecord: 'إعادة التسجيل',
    submit: 'إرسال إلى المعلم', sending: 'جارٍ الإرسال…', fromAyah: 'من الآية', toAyah: 'إلى الآية',
    recGo: 'سجّل', tipsTitle: 'نصائح للحفظ',
    tip1h: 'استمع أولًا', tip1: 'اسمع الآيات مرات كثيرة قبل أن تبدأ الحفظ.',
    tip2h: 'اقرأ من المصحف', tip2: 'والأفضل أن يكون المصحف نفسه في كل مرة.',
    tip3h: 'قليلًا كل يوم', tip3: 'ثلاث إلى خمس آيات تثبت خير من صفحة تُنسى.',
    tip4h: 'افهم المعنى', tip4: 'فهم الآيات يعينك على ثباتها في الذاكرة.',
    tip5h: 'اكتب ما حفظت', tip5: 'اكتب من ذاكرتك، ثم صحّح من المصحف.',
    sessionGone: 'انتهت جلسة الدخول، سجّل الدخول من جديد (تسجيلك ما زال محفوظًا في هذه الصفحة).',
    recChange: 'تغيير', recLine1: 'ستسجّل الآية {a}', recLineN: 'ستسجّل الآيات من {a} إلى {b}',
    recordTitle: 'سجّل حفظك', recordHelp: 'اقرأ الآيات الموجودة في هذه الصفحة من حفظك، وسجّل تلاوتك، ثم أرسلها إلى معلمك.',
    pending: 'بانتظار المراجعة', approved: 'معتمدة ✓', retry: 'تحتاج إلى إعادة',
    askGoalHead: 'اختر سورة', askGoalHelp: 'اختر السورة التي تريد حفظها. سيحدّد لك معلمك الآيات التي تبدأ بها، ثم تظهر في قائمتك.', askGoalBtn: 'اطلبها من معلّمك', goalWaitTitle: 'بانتظار معلّمك', goalWaitItem: 'سيحدّد معلمك الآيات', goalReqTitle: 'طلبات السور', goalReqSet: 'تحديد الآيات', ayahsInSurah: 'عدد الآيات: {n}', goalReqInvalid: 'تأكد من أرقام الآيات.', mkAyah: 'الآية {a}', mkHint: 'إذا أخطأ الطالب في كلمة فاضغط عليها لتضع عليها علامة. واضغط على كلمة ثانية لتشمل العلامة ما بينهما.', mkRec: 'سجّل ملاحظة صوتية', mkStop: 'إيقاف', mkAgain: 'سجّل من جديد', mkAdd: 'أضف العلامة', mkCancel: 'إلغاء', mkList: 'الكلمات التي عليها علامة: {n}', mkNoVoice: 'بلا ملاحظة صوتية', mkTitle: 'كلمات انتبه إليها', newTag: 'ردّ جديد من معلمك', mkHint3: 'وضع معلمك علامة على هذه الكلمات. تدرّب عليها من جديد.', mkErr: 'تعذّر تشغيل الملاحظة الصوتية. حاول مرة أخرى بعد قليل.', mkHint2: 'الكلمات التي بجانبها رمز السماعة عليها ملاحظة صوتية من معلمك. اضغط عليها لتسمعها.', mkHome: 'ترك لك معلمك ملاحظات على تلاوتك: {n}. اضغط لتسمعها.', recLockedTitle: 'التسجيل يفتح مع مسارك', recLockedText: 'يمكنك قراءة كل سورة والاستماع إليها. وإذا أردت تسجيل هذه السورة فاطلب من معلمك إضافتها إلى مسارك.', recAsk: 'اطلب من معلّمك إضافتها', recAsked: 'وصل طلبك. سيحدّد لك معلمك الآيات.', recWaiting: 'بانتظار أن يحدّد معلمك الآيات.', recAllowed: 'الآيات المفتوحة للتسجيل: {r}', recNotOpen: 'هذه الآيات غير مفتوحة للتسجيل بعد. اختر آيات من القائمة أعلاه.', recLimit: 'لديك تسجيلات تنتظر معلمك: {n}. انتظر المراجعة قبل إرسال المزيد.', navCalls: 'مكالماتي', callsRemain: 'مكالمات متبقية', callsNext: 'المكالمة القادمة', callsNextNone: 'لم يُحدَّد موعد بعد. سيتفق معك معلمك على الوقت.', callsHistory: 'السجل', callsUsed: 'تمّت مكالمة', callsAdded: 'عدد المكالمات المضافة: {n}', callsNoHist: 'لا شيء بعد.', callsSave: 'حفظ موعد المكالمة', navCallTimes: 'مواعيد المكالمات', ctLinkBad: 'يجب أن يبدأ الرابط بـ https://', ctMissing: 'شغّل ملف add-call-booking.sql في Supabase أولًا.', ctZoom: 'رابط الاجتماع (Zoom أو Google Meet…)', ctZoomHelp: 'لا يرى الطلاب هذا الرابط إلا بعد حجز مكالمة.', ctSave: 'حفظ', ctAddHead: 'أضف أوقاتًا متاحة', ctAddHelp: 'مدة كل مكالمة 30 دقيقة. مثلًا من 17:00 إلى 19:00 تعطي 4 مواعيد. استخدم «التكرار» لإضافة الأوقات نفسها للأسابيع القادمة.', ctDate: 'التاريخ', ctFrom: 'من', ctTo: 'إلى', ctWeeks: 'التكرار (عدد الأسابيع)', ctAdd: 'أضف المواعيد', ctList: 'المواعيد القادمة', ctOpen: 'متاح', ctBookedBy: 'حجزه {n}', ctDel: 'حذف', ctConfirmDel: 'حذف هذا الموعد؟ إن كان محجوزًا فسيُلغى الحجز.', ctNone: 'لا مواعيد بعد.', ctBad: 'تأكد من التاريخ والوقت.', bkHead: 'احجز مكالمة', bkHelp: 'اختر وقتًا متاحًا. تظهر الأوقات حسب توقيتك. مدة كل مكالمة 30 دقيقة عبر الإنترنت.', bkNone: 'لا توجد أوقات متاحة الآن. سيضيف معلمك المزيد قريبًا.', bkConfirm: 'حجز {t}؟', bkTaken: 'سبقك أحد إلى هذا الوقت. اختر وقتًا آخر.', bkYours: 'مكالمتك المحجوزة', bkJoin: 'انضم إلى المكالمة', bkCancel: 'إلغاء الحجز', bkCancelConfirm: 'إلغاء هذا الحجز؟', bkLate: 'بقي على المكالمة أقل من 12 ساعة. راسل معلمك لتغييرها.', bkZoomNote: 'المكالمة عبر الإنترنت. اضغط على الزر في وقت المكالمة.', bkNoCalls: 'لم تبقَ لديك مكالمات، لذلك الحجز مغلق.', bkNoLink: 'لم يضف معلمك رابط الاجتماع بعد. راسله من فضلك.', submitted: 'وصل تسجيلك! سيستمع إليه معلمك قريبًا.', teacherNote: 'ملاحظة المعلم',
    approve: '✓ اعتماد', tryAgain: '↻ اطلب الإعادة', note: 'ملاحظة اختيارية للطالب…',
    noRecordings: 'لم ترسل أي تسجيل بعد.', noPending: 'لا شيء هنا الآن.',
    reloadNow: 'أعد تحميل الصفحة',
    student: 'الطالب', loading: 'جارٍ التحميل…', errGeneric: 'حدث خطأ ما، أعد المحاولة.',
    micDenied: 'لا يمكن استخدام الميكروفون. اسمح للموقع بالوصول إليه من إعدادات المتصفح.',
    back: '→ كل السور', completed: 'مكتملة', loginToRecord: 'سجّل دخولك لتسجّل تلاوتك وترسلها إلى معلمك.',
    checkEmail: 'افتح بريدك (وانظر في مجلد الرسائل غير المرغوب فيها) واضغط على رابط التأكيد. لم يصلك شيء بعد دقائق؟ ربما لديك حساب من قبل، فسجّل الدخول أو اضغط «نسيت كلمة المرور؟».',
    heroTrust: 'للصغار والكبار، مبتدئين ومتقدمين · يستمع إلى كل تسجيل معلّم حقيقي', sampleNote: 'ما شاء الله، تلاوة واضحة وثابتة. واصل.', whyTitle: 'معلّم حقيقي يستمع إليك', whyText: 'التطبيقات تعدّ الأخطاء، أما المعلم فيسمع تلاوتك كما هي. يستمع معلمك إلى كل تسجيل ترسله، ثم يضع لك علامة خضراء أو يخبرك بما تصلحه، فتعرف دائمًا موضعك من الحفظ.', faqTitle: 'أسئلة شائعة', faq1q: 'من يستطيع الانضمام؟', faq1a: 'كل من يريد أن يحفظ، صغيرًا كان أو كبيرًا، مبتدئًا أو متقدمًا. ابدأ بسورة قصيرة أو بضع آيات.', faq2q: 'ماذا أحتاج؟', faq2a: 'هاتف أو حاسوب فيه ميكروفون، واتصال بالإنترنت.', faq3q: 'من يسمع تسجيلاتي؟', faq3a: 'أنت ومعلمك فقط، ويمكنك حذف التسجيل قبل اعتماده.', faq4q: 'ماذا لو أخطأت؟', faq4a: 'يضع لك المعلم «تحتاج إلى إعادة» مع ملاحظة. استمع إليها ثم أعد التسجيل.', chipAll: 'الكل', chipShort: 'جزء عمّ', chipPopular: 'الأشهر', navMap: 'خريطة حفظي', mapTitle: 'خريطة حفظي', mapIntro: 'كل مربع سورة حفظتها. الأخضر يعني أنها ثابتة، ثم تتحول إلى الأصفر فالأحمر كلما طال العهد بها. اضغط على أي سورة لتراجعها.', legFresh: 'ثابتة', legAging: 'راجعها قريبًا', legDue: 'حان وقت مراجعتها', legNone: 'لم تبدأ', mapEmpty: 'ستمتلئ الخريطة بالألوان كلما اعتمد معلمك تسجيلاتك.', allFresh: 'كل ما حفظته ثابت، ما شاء الله!', dueCount: 'سور تنتظر مراجعتك: {n}', dueBanner: 'حان وقت مراجعة الآيات {a}–{b}. عدد الأيام منذ آخر اعتماد لها: {d}. سجّلها من جديد لتعود خضراء.', stDue: 'مراجعة مستحقة', daysAgo: 'يوم', reciterLabel: 'القارئ', warshNote: 'هذا القارئ يقرأ برواية ورش، والنص المعروض برواية حفص، فقد تختلف بعض الكلمات عمّا تسمعه.', reciterError: 'تعذّر تحميل هذا التسجيل. جرّب قارئًا آخر.', riwayaBtn: '{r} \u21c4', riwayaTitle: 'اختر الرواية', riwayaHafs: 'حفص', riwayaWarsh: 'ورش', navHome: 'الرئيسية', navHow: 'كيف يعمل الموقع', menuLabel: 'القائمة', featTitle: 'كل ما يحتاجه الحافظ', f1t: 'حفص وورش', f1x: 'ادرس بالرواية التي تحفظ بها، مع نص وقارئ على الرواية نفسها.', f2t: 'خريطة لذاكرتك', f2x: 'ترى بنظرة واحدة ما هو حاضر في ذاكرتك وما يحتاج إلى مراجعة.', f3t: 'ملاحظات من معلمك', f3x: 'اعتماد، أو ملاحظة واضحة تدلّك على ما تصلحه.', f4t: 'خاص وبسيط', f4x: 'لا يسمع تسجيلاتك إلا أنت ومعلمك. ويعمل على أي هاتف.', ctaTitle: 'هل أنت مستعد لتبدأ؟', ctaText: 'أنشئ حسابك وأرسل أول تسجيل اليوم.', footTagline: 'احفظ القرآن ومعلّمك يستمع إليك.', footExplore: 'استكشف', footAbout: 'عن الموقع', footContact: 'تواصل معنا', rs1: 'اقرأ الصفحة', rs2: 'سجّل', rs3: 'أرسل', metaSurah: 'اقرأ {name} (عدد آياتها {n}) واستمع إليها واحفظها، ثم سجّل تلاوتك واحصل على اعتماد معلمك.', notFoundTitle: 'الصفحة غير موجودة', notFoundText: 'هذه الصفحة غير موجودة، وربما تم نقلها.', dashContinue: 'واصل {name}', dashStart: 'ابدأ {name}', ringLabel: 'من القرآن', journeyTitle: 'رحلتك في الحفظ', inProgress: 'قيد الحفظ', feedTitle: 'من معلمك', feedNone: 'ستجد هنا ملاحظات معلمك بعد أن يراجع أول تسجيل لك.', feedAll: 'كل تسجيلاتي', surahsDone: 'الخطوات التي أتممتها: {n}', tabRec: 'تسجيلاتي', closeLabel: 'إغلاق', deleteRec: 'حذف', confirmDelete: 'هل تريد حذف هذا التسجيل؟ لا يمكن التراجع عن ذلك.', pendingTab: 'للمراجعة', doneTab: 'تمت مراجعتها', studentsTab: 'الطلاب', noStudents: 'لا يوجد طلاب بعد.', allStudents: 'كل الطلاب', stApproved: 'آيات معتمدة', stPending: 'للمراجعة', stLast: 'آخر تسجيل', stNone: 'لا توجد تسجيلات بعد', stRecordings: 'كل التسجيلات', openSurah: 'فتح السورة', ayahRange: 'الآيات',
    notTeacher: 'هذه الصفحة للمعلمين فقط.', passMin: 'كلمة المرور قصيرة، اكتب 8 أحرف على الأقل.',
    footer: 'نص القرآن والترجمة: alquran.cloud · نص ورش: مجمع الملك فهد لطباعة المصحف الشريف · التلاوات عبر everyayah.com',
    verified: 'معتمد من المعلم',
    forgot: 'نسيت كلمة المرور؟', forgotTitle: 'استعادة كلمة المرور',
    forgotHelp: 'اكتب بريدك الإلكتروني وسنرسل إليك رابطًا لاختيار كلمة مرور جديدة.',
    sendLink: 'إرسال رابط الاستعادة', backToLogin: '→ العودة إلى تسجيل الدخول',
    resetSent: 'لقد أرسلنا إليك رابطًا لاختيار كلمة مرور جديدة. تفقّد بريدك الإلكتروني (ومجلد الرسائل غير المرغوب فيها).',
    resetTitle: 'اختيار كلمة مرور جديدة', newPassword: 'كلمة المرور الجديدة', savePassword: 'حفظ كلمة المرور',
    passUpdated: 'تم تحديث كلمة المرور.',
    resetInvalid: 'الرابط غير صالح أو انتهت مدته. اطلب رابطًا جديدًا، وافتحه في المتصفح نفسه الذي طلبته منه.',
    showPass: 'إظهار كلمة المرور', hidePass: 'إخفاء كلمة المرور',
    privacy: 'سياسة الخصوصية', agreePre: 'بإنشاء حساب فإنك توافق على', bkpTitle: 'نسخة احتياطية', bkpText: 'احفظ على حاسوبك نسخة من كل ما في الموقع (الطلاب وقائمة التسجيلات والمدفوعات والمراحل والمكالمات والملاحظات). افعل ذلك مرة كل أسبوع واحتفظ بالملف في مكان آمن. فيه بيانات خاصة، فلا تشاركه مع أحد.', bkpBtn: 'تنزيل النسخة الاحتياطية', bkpCsv: 'قائمة الطلاب (إكسل)', bkpBusy: 'جارٍ التحضير\u2026', bkpDone: 'تم. حُفظ الملف في مجلد التنزيلات.', bkpNote: 'ملفات الصوت ليست داخل هذا الملف، فهي محفوظة في مخزن الموقع الخاص.', bkpErr: 'تعذّرت قراءة بعض البيانات: ', famTitle: 'من يتدرّب الآن؟', famSub: 'اختر الطالب لتتابع.', famAdd: 'إضافة طفل', famNameLbl: 'اسم الطفل', famAddBtn: 'إضافة', famAdding: 'جارٍ الإضافة\u2026', famPrice: 'لكل طفل باقته ودفعته الخاصة، فطفلان يعنيان دفعتين.', famSwitch: 'تغيير الطالب', famCard: 'العائلة', famCardSub: 'جميع من يستخدمون هذا الحساب. افتح الملف الشخصي لتتدرّب أو لتدفع عن ذلك الطفل.', famMain: 'الحساب الرئيسي', famCurrent: 'مفتوح الآن', famOpen: 'فتح', famNoPlan: 'لا توجد باقة بعد', famManaged: 'هذا الملف يُدار من حساب الوالد.', famLimit: 'يمكنك إضافة 4 أطفال على الأكثر.', famErr: 'تعذّرت إضافة الطفل. حاول مرة أخرى.', famSwitchErr: 'تعذّر التبديل. سجّل الدخول من جديد ببريد الوالد.', famDelFirst: 'لحذف هذا الحساب احذف ملف كل طفل أولًا: اضغط «تغيير الطالب»، وافتح ملف الطفل، واحذفه من أسفل الصفحة. وتُحذف تسجيلاته معه. ثم عُد إلى هنا لحذف الحساب الرئيسي.', famDelType: 'اكتب اسم هذا الطفل للتأكيد', famFor: 'الدفع عن {name}', famTag: 'عائلة', famOf: 'عائلة {name}', famPlans: 'عندك أكثر من طفل؟ حساب واحد وملف لكل طفل، ولكل طفل باقته ودفعته.', qq19: 'هل يمكنني تسجيل أكثر من طفل ببريد واحد؟', qa19: 'نعم. سجّل الدخول ببريدك، وافتح الملف الشخصي، واضغط «إضافة طفل». لكل طفل ملفه الخاص بتسجيلاته ومساره وباقته، وتختار في كل مرة تدخل فيها من يتدرّب. ولكل طفل باقته، فطفلان يعنيان دفعتين.',  terms: 'شروط الاستخدام', agreeAnd: 'و', agreeMinor: 'إن كان عمرك أقل من 18 عامًا فيجب أن ينشئ الحساب أحد والديك أو وليّ أمرك، أو يوافق عليه.',
    darkMode: 'التبديل إلى الوضع الداكن', lightMode: 'التبديل إلى الوضع الفاتح', allSurahs: 'جميع السور',
    greeting: 'السلام عليكم',
    progressLine: 'عدد الآيات التي حفظتها واعتمدها معلّمك: {a}. بارك الله فيك.',
    progressNone: 'اختر سورة وسجّل أول آية تحفظها.',
    heroTitle: 'احفظ القرآن، ومعلّمك يصغي إليك.',
    heroText: 'سجّل ما حفظته من الآيات، فيستمع إليه معلّمك ويضع لك علامة خضراء إن أتقنته.',
    sampleRef: 'سورة الإخلاص، الآية 1', sampleOk: 'اعتمده معلمك',
    step1Title: 'اقرأ واستمع', step1Text: 'تابع الآيات وأنت تسمع القارئ آية بعد آية.',
    step2Title: 'سجّل تلاوتك', step2Text: 'اقرأ ما حفظته من الآيات ثم أرسل التسجيل.',
    step3Title: 'احصل على العلامة الخضراء', step3Text: 'يستمع إليه معلمك فيعتمد الآيات المتقنة، أو يدلّك على ما تصلحه.',
    previewTitle: 'نظرة سريعة على الموقع', navGoals: 'مساري', goalLabel: 'المرحلة {n} من {m}', goalLocked: 'تُفتح بعد إتمام المرحلة {n}', goalDone: 'أتممت هذه المرحلة', goalAllDone: 'أتممت كل المراحل، ما شاء الله! ستُضاف مراحل جديدة قريبًا.', goalStepsN: 'الخطوات: {n}', goalsIntro: 'تابع تقدّمك في القرآن كله جزءًا جزءًا، وامضِ في مسارك مرحلةً بعد مرحلة.', goalNext: 'الخطوة التالية', creditsLink: 'المصادر والشكر', contactTitle: 'تواصل معنا', contactSub: 'أسئلة عن الموقع أو باقتك أو تسجيلاتك؟ راسلنا.', cWhats: 'راسلنا على واتساب', cEmail: 'أرسل بريدًا إلكترونيًا', cName: 'اسمك', cEmailF: 'بريدك الإلكتروني', cMsg: 'رسالتك', cSend: 'أرسل الرسالة', cSent: 'شكرًا لك. وصلت رسالتك وسنرد عليك بالبريد الإلكتروني.', cErr: 'تعذّر إرسال الرسالة. حاول مرة أخرى، أو راسلنا على واتساب.', cFill: 'من فضلك اكتب اسمك وبريدًا إلكترونيًا صحيحًا ورسالتك.', cReply: 'نرد عادةً خلال يوم.', cQuick: 'الإجابات السريعة في صفحة الأسئلة.', cInsta: 'تابعنا على إنستغرام', cWait: 'انتظر قليلًا قبل إرسال رسالة أخرى.', helperTitle: 'تحتاج مساعدة؟', helperHi: 'مرحبًا، كيف أساعدك؟', helperBack: 'رجوع', helperMore: 'المزيد من الأسئلة', helperAria: 'افتح المساعدة', helperClose: 'إغلاق', hq1: 'كم سعر الاشتراك؟', hq2: 'كيف أدفع؟', hq3: 'كيف يعمل التسجيل؟', hq4: 'ما المكالمة الأسبوعية؟', hq5: 'هل يعمل على الهاتف؟', hq6: 'هل يمكنني الإلغاء؟', callsTitle: 'مكالماتك الأسبوعية', callsLeft: 'المتبقي: {n}', callsNone: 'لا توجد مكالمات متبقية. تأتيك مكالمات جديدة مع دفعتك التالية للباقة الذهبية.', callsHelp: 'احجز وقتًا متاحًا أدناه، أو راسل معلمك.', callsBook: 'راسل معلمك', callsMsg: 'السلام عليكم، أريد ترتيب موعد مكالمتي.', callDone: 'تمت المكالمة', callPlus: '+1 مكالمة', callsN: 'المكالمات: {n}', qg0: 'البداية', qg1: 'التسجيل والمراجعة', qg2: 'الباقات والدفع', qg3: 'الخصوصية', qq1: 'ما هو حُفَّاظ؟', qa1: 'موقع تقرأ فيه السورة وتستمع إلى تلاوتها، ثم تسجّل نفسك تتلوها غيبًا، ويستمع معلّم حقيقي إلى تسجيلك ويرسل لك مراجعته.', qq2: 'لمن هذا الموقع؟', qa2: 'للصغار والمراهقين والكبار، من المبتدئين إلى من يراجعون ما حفظوه. وأنت تختار سرعتك.', qq3: 'هل أحتاج إلى قراءة العربية؟', qa3: 'تفيد القراءة، لكن يمكنك أن تبدأ بالاستماع والترديد. النص والتلاوة جنبًا إلى جنب، وتظهر الترجمة الإنجليزية أيضًا. ويمكنك الحفظ من مصحف مطبوع.', qq4: 'هل يمكن لوليّ الأمر التسجيل لطفله؟', qa4: 'نعم. أنشئ الحساب ببريدك الإلكتروني، واختر مسار طفلك، ودعه يسجّل. وستصلك رسائل المراجعة.', qq5: 'كيف يعمل التسجيل؟', qa5: 'افتح السورة واضغط «سجّل»، واتلُ من حفظك ثم أرسل. يمكنك الاستماع إلى تسجيلك وحذفه قبل الإرسال.', qq6: 'ماذا لو أخطأت؟', qa6: 'أرسل التسجيل رغم ذلك. يستمع المعلّم إلى التسجيل كله، وتخبرك المراجعة بما يجب تصحيحه. والأخطاء جزء من الحفظ.', qq7: 'كيف أعرف أن تسجيلي قد روجع؟', qa7: 'تصلك رسالة بريدية، وتظهر النتيجة في الموقع: علامة صح خضراء إن كان محفوظًا، أو ملاحظة وطلب بإعادة المحاولة.', qq8: 'ماذا تعني الألوان؟', qa8: 'الأخضر يعني أنك حفظتها، والأصفر أنك أوشكت، والأبيض أنك لم تبدأ بعد. وفي خريطة حفظك تتحول السورة إلى الذهبي ثم الأحمر عندما يحين وقت مراجعتها.', qq9: 'ما الروايات المتوفرة؟', qa9: 'حفص وورش، مع عدة قرّاء لكل رواية. ويمكنك التبديل من القائمة في الأعلى.', qq10: 'هل يعمل على الهاتف؟', qa10: 'نعم، على أي هاتف أو جهاز لوحي أو حاسوب فيه متصفح. اسمح باستخدام الميكروفون عندما يطلب المتصفح ذلك.', qq11: 'كيف أحافظ على ما حفظته؟', qa11: 'ينبّهك الموقع عندما يحين وقت مراجعة السورة: أول مرة بعد نحو أسبوع، ثم تطول المدة مرة بعد مرة، حتى يبقى ما حفظته راسخًا.', qq12: 'كم سعر الاشتراك؟', qa12: 'الفضية 20 دولارًا في الشهر، والذهبية 40 دولارًا في الشهر. وتدفع شهرًا بشهر.', qq13: 'ما الفرق بين الفضية والذهبية؟', qa13: 'كلتاهما تشمل الاستماع والتسجيل ومراجعة المعلّم. وتزيد الذهبية مكالمة مدتها 30 دقيقة كل أسبوع مع معلمك لمراجعة ما حفظته.', qq14: 'كيف أدفع؟', qa14: 'بتحويل بنكي أو باي بال أو ويسترن يونيون / موني غرام أو ريميتلي. وبعد الدفع اضغط «لقد دفعت» ويُفتح حسابك عند تأكيد الدفع.', qq15: 'هل يمكنني الإلغاء؟', qa15: 'نعم. لا يتجدد شيء تلقائيًا، فيكفي ألّا تدفع للشهر التالي.', qq16: 'من يستطيع سماع تسجيلاتي؟', qa16: 'أنت ومعلمك فقط. التسجيلات خاصة ولا تُعرض على طلاب آخرين.', qq17: 'هل يمكنني طلب حذف تسجيلاتي أو حسابي؟', qa17: 'نعم. افتح ملفك الشخصي واضغط «حذف حسابي» في أسفل الصفحة، أو راسلنا ونحذفه لك.', qq18: 'هل يمكنني إضافة حُفَّاظ إلى الشاشة الرئيسية في هاتفي؟', qa18: 'نعم، ليُفتح مثل التطبيق. في الآيفون افتح الموقع في سفاري، واضغط زر المشاركة، ثم مرّر القائمة إلى الأسفل واضغط «إضافة إلى الشاشة الرئيسية». وفي الأندرويد افتحه في كروم، واضغط النقاط الثلاث، ثم «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».', qCta: 'ما زال عندك سؤال؟ اسألني مباشرة.', seeAllQ: 'كل الأسئلة', qTitle: 'أسئلة يطرحها الناس', monthNote: 'تدفع شهرًا بشهر. بلا التزام، وتتوقف متى شئت.', plansTitle: 'اختر طريقتك في الحفظ', plansSub: 'يستمع إلى كل تسجيل معلّم حقيقي. اختر الباقة التي تناسبك.', billMonthly: 'شهري', billYearly: 'سنوي', yearSave: 'أشهر مجانية: {n}', perYear: 'في السنة', permonthEq: '{p} في الشهر', getPlan: 'اختر {plan}', bestValue: 'مع مكالمة أسبوعية', cmpTitle: 'ما الذي تشمله كل باقة', cmpFree: 'غير متوفر', cf1: 'استمع إلى كل سورة بروايتي حفص وورش', cf2: 'سجّل تلاوتك كما تشاء', cf3: 'مراجعة المعلم بملاحظات أو علامة صح خضراء', cf4: 'المسار وخريطة التقدّم', cf5: 'بريد إلكتروني عند مراجعة تسجيلك', cf6: 'مكالمة مدتها 30 دقيقة كل أسبوع مع معلمك', plansPayTitle: 'طريقة الدفع', plansPayNote: 'يُفتح حسابك بمجرد تأكيد الدفع، وتصلك رسالة بريدية عند التفعيل.', planQTitle: 'أسئلة عن الباقات', pq1: 'هل يمكنني الإلغاء؟', pa1: 'نعم. تدفع شهرًا بشهر ولا يتجدد شيء تلقائيًا. يكفي ألّا تدفع للشهر التالي.', pq2: 'ماذا لو فاتني شهر؟', pa2: 'يتوقف اشتراكك عند انتهاء المدة، وتبقى تسجيلاتك وتقدّمك محفوظة، ويعود كل شيء بمجرد أن تدفع.', pq3: 'هل يمكنني الانتقال من الفضية إلى الذهبية؟', pa3: 'نعم، في أي وقت. راسلني على واتساب وتكون دفعتك التالية بسعر الباقة الجديدة.', pq4: 'متى يُفتح حسابي بعد الدفع؟', pa4: 'عادةً في اليوم نفسه، بعد أن أرى دفعتك. تصلك رسالة بريدية فور التفعيل.', pq5: 'كيف تعمل المكالمة الأسبوعية في الذهبية؟', pa5: 'نتحدث 30 دقيقة كل أسبوع في وقت نتفق عليه معًا، ونراجع ما حفظته.', askWa: 'لست متأكدًا من الباقة؟ اسألني على واتساب', trialLine: 'جرّب الموقع مجانًا قبل الدفع. عدد أيام التجربة: {n}.', familyLine: 'خصم العائلة: {n}% على كل طالب إضافي من الأسرة نفسها. اسألني على واتساب.', seeAllPlans: 'قارن بين الباقات', payTerm: 'مدة الاشتراك', payAmount: 'المبلغ المطلوب', payYear: 'تأكيد +سنة', plansMeta: 'باقات وأسعار حفظ القرآن مع معلّم يستمع إلى كل تسجيل.', backTo: '→ رجوع', ayahsRange: 'الآيات {a}–{b}', tabProg: 'قيد الحفظ', addedByMe: 'أضفتها أنا', contTitle: 'التالي لك', emptyTab: 'لا شيء هنا بعد.', vSurahs: 'السور', vJuz: 'الأجزاء', vHizb: 'الأحزاب', chipGoal: 'المرحلة {n}', juzN: 'الجزء {n}', hizbN: 'الحزب {n}', startsAt: 'يبدأ من', meccan: 'مكية', medinan: 'مدنية', prevS: 'السابقة', nextS: 'التالية', nothingFound: 'لا توجد نتائج.', inJuzN: 'الجزء {n}', howTitle2: 'كيف يعمل الموقع', howSub: 'من أول سورة إلى العلامة الخضراء، خطوة بخطوة.', howMore: 'اقرأ الدليل الكامل', hw1t: 'اتبع مسارك', hw1p: 'يجهّز لك معلمك مسارك مرحلةً بعد مرحلة، وتُفتح الخطوة التالية عند إتمام التي قبلها. ويمكنك أيضًا أن تطلب من معلمك إضافة سورة تختارها أنت، وهو من يحدد لك الآيات.', hw2t: 'استمع واقرأ', hw2p: 'افتح سورة، واقرأ النص واستمع إلى قارئ. اختر رواية حفص أو ورش والصوت الذي تحبه، ثم شغّل آية آية أو السورة كاملة.', hw3t: 'احفظ', hw3p: 'احفظ على الموقع بالنص والصوت، أو من مصحفك الخاص. كرّر كل آية حتى تصبح سهلة.', hw4t: 'سجّل تلاوتك من حفظك', hw4p: 'اضغط تسجيل واقرأ عن ظهر قلب. يمكنك تسجيل الخطوة التي أنت فيها، وكل ما حفظته من قبل. ويمكن أن ينتظر المراجعة حتى 5 تسجيلات. لا تقلق إن أخطأت، فمعلّمك يستمع إلى كل شيء، وهكذا تتحسّن.', hw5t: 'معلمك يراجع تسجيلك', hw5p: 'يستمع معلمك إلى تسجيلك. فإما تحصل على علامة خضراء، وإما تصلك ملاحظة بما يجب تصحيحه لتعيد المحاولة. وقد يضغط معلمك على الكلمة التي أخطأت فيها ويسجّل لك ملاحظة صوتية قصيرة تبيّن لك كيف تنطقها.', hw6t: 'معنى الألوان', hw6p: 'يظهر تقدمك بثلاثة ألوان، في كل سورة وفي كل مرحلة.', hwGreen: 'محفوظ', hwGreenP: 'اعتمده معلمك.', hwYellow: 'قريب من الإتقان', hwYellowP: 'بدأت، ويحتاج إلى مزيد من الجهد.', hwWhite: 'لم يبدأ', hwWhiteP: 'لم يُسجَّل شيء بعد.', hw7t: 'مكالمة أسبوعية مع معلمك', hw7p: 'مع الباقة الذهبية تحصل على مكالمة مدتها 30 دقيقة كل أسبوع. احجز وقتًا متاحًا من الموقع وانضم بضغطة واحدة. تراجع أنت ومعلمك ما حفظته معًا، ويسجّل معلمك كل سورة راجعتها.', hwGoldTag: 'الباقة الذهبية', hwGoodT: 'مهم أن تعرف', hwg1t: 'رسائل بالبريد', hwg1p: 'تصلك رسالة بريدية كلما راجع معلمك تسجيلًا لك.', hwg2t: 'تسجيلاتك خاصة', hwg2p: 'لا يسمع تسجيلاتك إلا أنت ومعلمك.', hwg3t: 'المراجعة', hwg3p: 'تتحول السورة المحفوظة إلى الذهبي ثم الأحمر عندما يحين وقت مراجعتها. سجّلها من جديد ليعتمدها معلمك. وكل مراجعة جيدة تطيل المدة حتى المراجعة التالية: في البداية نحو أسبوع، ثم شهر أو أكثر.', hwg4t: 'نصائح للتسجيل', hwg4p: 'اختر مكانًا هادئًا، وقرّب الهاتف منك، واقرأ بسرعتك المعتادة.', hwg5t: 'أكثر من طفل؟', hwg5p: 'أضف كل طفل من ملفك الشخصي. تسجّل الدخول مرة واحدة وتختار من يتدرّب. ولكل طفل باقته ودفعته.', hwg6t: 'استخدمه كتطبيق', hwg6p: 'أضف حُفَّاظ إلى الشاشة الرئيسية في هاتفك من زر المشاركة أو القائمة في المتصفح.', hwStart: 'ابدأ الآن', hwGoals: 'اذهب إلى مساري', menuTop: 'القائمة', menuBilling: 'الاشتراك والدفع', menuPlans: 'الباقات والأسعار', contactLbl: 'تواصل معنا', darkLabel: 'الوضع الداكن', shareSite: 'شارك الموقع', shareCopied: 'تم نسخ الرابط', pauseAll: '\u23f8 إيقاف مؤقت', resumeAll: '\u25b6 استئناف', authWait: 'انتظر دقيقة ثم حاول مرة أخرى. وإن كنت قد سجّلت من قبل، فابحث في بريدك (وفي مجلد الرسائل غير المرغوب فيها) عن رابط التأكيد ثم سجّل الدخول.', authBad: 'البريد الإلكتروني أو كلمة المرور غير صحيحة. تحقّق منهما وحاول مرة أخرى، أو اضغط «نسيت كلمة المرور؟».', authUnconf: 'أكّد بريدك الإلكتروني أولًا. ابحث عن الرابط في صندوق الوارد، وفي مجلد الرسائل غير المرغوب فيها (Spam) إن لم تجده.', remitlyNote: 'في ريميتلي اختر الاستلام نقدًا من كاش بلوس (المغرب) واستعمل بيانات المستلم أدناه.', copy: 'نسخ', copied: 'تم النسخ',
    priceTitle: 'باقات شهرية بسيطة', priceSub: 'يستمع إلى كل تسجيل معلّم حقيقي. ويمكنك التوقف متى شئت.', navPlans: 'الباقات', pf1: 'استمع إلى كل سورة بروايتي حفص وورش', pf2: 'سجّل تلاوتك واحصل على مراجعة معلمك', pf3: 'مسار وتتبّع للتقدّم', pf4: 'مكالمة مدتها 30 دقيقة كل أسبوع مع معلمك', popular: 'تشمل مكالمة أسبوعية', choosePlan: 'ابدأ الآن',
    navPay: 'الاشتراك', payTitle: 'اشتراكك', payActive: 'نشط حتى {d}', payNone: 'اشتراكك غير نشط. اختر باقة وادفع لتبدأ التعلّم.', payPlan: 'الباقة',
    silver: 'الفضية', gold: 'الذهبية', silverText: 'وصول كامل: استمع وسجّل واحصل على مراجعة معلمك.', goldText: 'كل ما في الفضية، مع مكالمة مدتها 30 دقيقة كل أسبوع مع معلمك.', perMonth: 'في الشهر',
    payHow: 'طريقة الدفع', navBuilder: 'بناء المسار', gbAtLabel: 'مكان الإضافة', gbAtEnd: 'في النهاية', gbAtStart: 'في البداية', gbAtAfter: 'بعد الخطوة {n}', gbAddWhole: 'إضافة السورة كاملة', gbAddAfter: 'إضافة بعدها', gbEditRange: 'تعديل الآيات', gbFrom: 'من الآية', gbTo: 'إلى الآية', gbRangeBad: 'تأكد من الأرقام: يجب ألا تكون «من» أكبر من «إلى»، ولا تتجاوز «إلى» آخر آية في السورة.', grpProgress: 'تم {a} من {b}', gbJoin: 'ضمّها إلى الخطوة السابقة', gbSplitOff: 'اجعلها خطوة مستقلة', gbJoined: 'ضمن الخطوة السابقة', gbStageWord: 'مرحلة', jnWord: 'رحلة', jnNew: '+ رحلة جديدة', jnAddStage: '+ مرحلة جديدة في هذه الرحلة', jnMove: 'انقل إلى رحلة…', jnNone: 'بدون رحلة', jnLooseHead: 'مراحل ليست في رحلة بعد', jnLooseHelp: 'ضعها في رحلة ليبقى المسار واضحًا وسهل القراءة.', jnGroupAll: 'ضع هذه المراحل في رحلة جديدة', jnConfirmDel: 'هل تريد حذف هذه الرحلة؟ تبقى مراحلها في قائمتك دون رحلة.', jnMissing: 'الرحلات تحتاج خطوة إضافية: شغّل ملف add-journeys.sql في Supabase (SQL Editor) ثم أعد تحميل الصفحة.', jnStageCount: 'المراحل: {n}', jnStagesN: 'المراحل: {a} من {b}', jnLocked: 'تُفتح بعد إتمام الرحلة {n}', jnDone: 'أتممت هذه الرحلة', jnRename: 'إعادة تسمية', jnEmpty: 'لا توجد مراحل في هذه الرحلة بعد.', gbRestoreText: 'المراحل الأولى التي جاء بها الموقع غير موجودة في قائمتك. يمكنك إعادتها، وستوضع في البداية وتبقى مراحلك بعدها.', gbRestore: 'أعد المراحل الأصلية', gbTitle: 'منشئ المسار', gbIntro: 'ابنِ المسار الذي يتبعه طلابك. المسار رحلات، والرحلة مجموعة مراحل، والمرحلة قائمة من الخطوات، والخطوة سورة كاملة أو جزء منها.', gbMissing: 'جدول المراحل غير موجود بعد. شغّل ملف add-goals-table.sql في Supabase (SQL Editor) ثم أعد تحميل الصفحة.', gbBuiltin: 'يرى الطلاب الآن المراحل الأساسية المضمّنة. انسخها إلى هنا لتتمكن من تعديلها.', gbCopy: 'انسخ المراحل الأساسية إلى هنا', gbNew: '+ مرحلة جديدة', gbSteps: 'الخطوات: {n}', gbEdit: 'تعديل', gbConfirmDel: 'هل تريد حذف هذه المرحلة؟ لن يراها الطلاب بعد الآن.', gbEditTitle: 'تعديل المرحلة', gbTitleEn: 'العنوان بالإنجليزية', gbTitleAr: 'العنوان بالعربية', gbStepsHead: 'الخطوات', gbNoSteps: 'لا توجد خطوات بعد. أضف سورة من الأسفل.', gbAddHead: 'أضف خطوات من سورة', gbSplit: 'افتح السورة', gbSplitHelp: 'اضغط بين آيتين لتقطع عندهما. كل قطعة تصبح خطوة واحدة. العلامة الخضراء تبيّن بداية مقطع جديد من السورة.', gbHafsNote: 'ترقيم الآيات حسب رواية حفص.', gbMin: 'أقل عدد آيات', gbMax: 'أكثر عدد آيات', gbSuggest: 'اقترح مواضع القطع', gbNoCuts: 'السورة كلها خطوة واحدة', gbAddSteps: 'أضف هذه الخطوات إلى المرحلة', gbStepN: 'الخطوة {n}', gbAyahsN: 'الآيات: {n}', gbWordsN: 'الكلمات: {n}', gbLong: 'طويلة', gbShort: 'قصيرة', gbSection: 'بداية مقطع جديد', gbCutHere: 'اقطع هنا', wholeSurah2: 'السورة كاملة', goalsHeroSub: 'أنت الآن في الحزب {n}. تقدّم آية بعد آية.', gcTeacherT: 'المسار الذي أعدّه معلّمي', gcTeacherP: 'طريقك خطوة خطوة، يحدده معلّمك.', gcMineT: 'سور اخترتها بنفسي', gcMineP: 'سور تختار حفظها بنفسك.', gcMineN: 'عدد السور: {n}', gcMineNone: 'أضف أول سورة', tgIntro: 'مرحلةً بعد مرحلة. سورتك التالية مميّزة.', tgNext: 'التالية', tgLockTip: 'أتمّ السور التي قبل هذه أولًا.', tgContinue: 'واصل', juzTitle: 'أجزاؤك الثلاثون', juzN: 'الجزء {n}', juzDone: 'الأجزاء التي أتممتها: {n}. واصل، آية بعد آية.', juzNone: 'يمتلئ كل جزء كلما اعتمد معلّمك آياتك. كل آية لها قيمتها.', teacherGoals: 'مسار معلّمك', goalCount: 'الخطوات المنجزة: {a} من {b}', ringAyahs: 'آية', ringBegin: 'بسم الله', ringBeginSub: 'ابدأ اليوم', gentleLabel: 'تذكير لطيف', todayTitle: 'اليوم', todayOpen: 'افتح', todayView: 'عرض', todayWait1: 'تسجيل واحد ينتظر معلّمك', todayWaitN: 'تسجيلات تنتظر معلّمك: {n}', todayGoals: 'عرض مساري كاملًا', weekLine: 'هذا الأسبوع: تسجيلات مرسلة {a}، ومعتمدة {b}', weekNone: 'لم تُرسل أي تسجيل هذا الأسبوع بعد. تلاوة قصيرة واحدة تكفي للبداية.', streakN: 'أيام متتالية: {n}', streakTip: 'أيام متتالية أرسلت فيها تسجيلًا', profEdit: 'تعديل', profPhone: 'رقم الهاتف', profPhoneNone: 'لم يُضف', profPhoneHint: 'اختياري، ولا يراه إلا معلّمك. اكتبه بالصيغة الدولية، مثل +212 6XX XXX XXX.', profPhoneBad: 'من فضلك اكتب رقم هاتف صحيحًا.', profTitle: 'ملفي الشخصي', profTeacher: 'معلّم', profName: 'الاسم الكامل', profSave: 'حفظ', profSaved: 'تم الحفظ.', profEmail: 'البريد الإلكتروني', profPass: 'كلمة المرور', profPassText: 'سنرسل إليك رابطًا لاختيار كلمة مرور جديدة.', profPassBtn: 'أرسل لي الرابط', profSub: 'الاشتراك', profSubNone: 'لا توجد باقة نشطة.', profSubGo: 'إدارة الاشتراك', profPrefs: 'التفضيلات', profLang: 'اللغة', profOn: 'مفعّل', profOff: 'متوقف', profDelT: 'حذف حسابي', profDelText: 'سيُحذف حسابك وتسجيلاتك وسجل مدفوعاتك نهائيًا، ولا يمكن التراجع عن ذلك.', profDelBtn: 'حذف حسابي', profDelType: 'اكتب بريدك الإلكتروني للتأكيد', profDelYes: 'نعم، احذف كل شيء', profCancel: 'إلغاء', payRenewOpen: 'تجديد باقتي أو تغييرها', pwDoneTitle: 'تم تحديث كلمة المرور', pwDoneText: 'تم حفظ كلمة المرور الجديدة وأنت مسجّل الدخول.', confTitle: 'تم تأكيد بريدك الإلكتروني', confTextIn: 'حسابك جاهز. اختر باقة لتبدأ التلاوة مع معلّمك.', confTextOut: 'تم تأكيد بريدك الإلكتروني. سجّل الدخول للمتابعة.', confPlan: 'اختر باقة', confHome: 'اذهب إلى حسابي', confNote: 'يُفتح حسابك بمجرد تأكيد دفعتك.', authVerseTr: '', authVerseRef: 'المزمل \u00b7 73:4', passConfirm: 'تأكيد كلمة المرور', passMismatch: 'كلمتا المرور غير متطابقتين.', authSideTL: 'أهلًا بعودتك', authSidePL: 'معلّمك يستمع إليك. أكمل من حيث توقفت.', authSideTS: 'ابدأ رحلتك', authSidePS: 'أنشئ حسابك ثم اختر باقة لتبدأ.', authPt1: 'استمع إلى كل سورة بصوت القارئ', authPt2: 'سجّل تلاوتك في أي وقت', authPt3: 'معلّم حقيقي يراجع كل تسجيل', authGoogle: 'المتابعة عبر Google', authOr: 'أو', signingIn: 'جارٍ تسجيل الدخول\u2026', creating: 'جارٍ إنشاء حسابك\u2026', errName: 'يرجى إدخال اسمك الكامل.', errEmail: 'يرجى إدخال بريد إلكتروني صحيح.', passHint: '8 أحرف على الأقل.', teachPayN: 'دفعات تنتظر التأكيد: {n}', teachPayBtn: 'افتح المدفوعات', crIntro: 'القرآن والأدوات التي يقوم عليها حُفَّاظ هي ثمرة جهد غيرنا. شكرًا لكل من أتاحها.', crTextT: 'نص القرآن (حفص)', crTextD: 'النص العربي، والترجمة الإنجليزية من عمل Saheeh International، عبر خدمة Al Quran Cloud.', crWarshT: 'نص ورش', crWarshD: 'نص ورش وخطّه من مجمع الملك فهد لطباعة المصحف الشريف.', crAudioT: 'التلاوات', crAudioD: 'التلاوات الصوتية.', crFontsT: 'الخطوط', crFontsD: 'أميري وشهرزاد الجديد وكايرو وتجوال وآي بي إم بلكس عربي، عبر خطوط Google، برخص مفتوحة.', crAccT: 'وجدت خطأً؟', crAcc: 'نعرض النص كما تنشره هذه المصادر. إن لاحظت حرفًا أو كلمة أو صوتاً خاطئاً فأخبرنا وسنراجعه.', crReport: 'أبلغ عن خطأ', crNoteT: 'كلمة من معلّمك', crNote: 'بدأ حُفَّاظ من حلقتي أنا. أردت أن يُسمَع كل طالب لا أن يقرأ فقط. أستمع بنفسي إلى كل تسجيل. شكرًا لثقتك بي في تلاوتك.', crSign: 'محمد بويدان، المعلّم', proofLabel: 'صورة أو لقطة شاشة للدفع',  proofReq: 'من فضلك أضف لقطة شاشة للدفع ليتمكن معلمك من تأكيده.', proofChoose: 'اختر صورة', proofNone: 'لم تُختر صورة', proofHint: 'صورة الإيصال تساعدنا على التأكيد بشكل أسرع.', proofErr: 'تعذّر رفع الصورة. جرّب صورة أصغر، أو أرسلها إلينا على واتساب.', proofView: 'عرض الإثبات', payStep1: 'اختر باقتك', payStep2: 'ادفع', payStep3: 'أخبرنا أنك دفعت', tabBank: 'التجاري وفا بنك', tabPaypal: 'باي بال', tabWu: 'ويسترن يونيون', tabRemitly: 'ريميتلي', payToSend: 'المبلغ المطلوب', payNameTip: 'اكتب اسمك الكامل في التحويل حتى نجده.', payOpenPaypal: 'افتح باي بال', payMethodIs: 'طريقة الدفع', daysLeft: 'الأيام المتبقية: {n}', payRenewNote: 'ادفع من جديد قبل تاريخ الانتهاء حتى لا يتوقف اشتراكك.', mBank: 'تحويل بنكي', mPaypal: 'باي بال (تُقبل البطاقات)', mWu: 'ويسترن يونيون / موني غرام', wuPhone: 'الهاتف', mRemitly: 'ريميتلي (كاش بلوس)', bankHolder: 'صاحب الحساب', bankName: 'البنك', bankRib: 'رقم الحساب (RIB)', wuName: 'اسم المستلم', wuCity: 'المدينة',
    payAfterT: 'بعد الدفع', payAfter: 'أخبرنا هنا ليفعّل معلمك باقتك.', payMethod: 'كيف دفعت؟', payRef: 'المرجع أو اسم المرسل (اختياري)', payDone: 'لقد دفعت', paySent: 'شكرًا! سيفعّل معلمك باقتك قريبًا.', payHistory: 'مدفوعاتك',
    payWait: 'بانتظار التأكيد', payOk: 'تم التأكيد', payNo: 'لم نجد الدفعة', payContact: 'أسئلة؟ تواصل معنا على واتساب', payThanks: 'شكرًا لك! وصلنا إشعار الدفع وصورة الإثبات. سيُفتح حسابك فور تأكيد الدفعة، وسيصلك بريد إلكتروني.', waitCount: 'انتظر قليلًا ثم حاول مرة أخرى. الثواني المتبقية: {n}', finalStep: 'تلاوة كاملة', gbFinal: 'خطوة أخيرة: السورة كاملة في تسجيل واحد', tgMore: 'تظهر هنا مراحل أخرى كلما أتممت مرحلة.', stuMapTitle: 'خريطة الحفظ', stuTabOv: 'نظرة عامة', stuTabRec: 'التسجيلات', stuTabPlan: 'الباقة', stuSearch: 'ابحث بالاسم أو البريد أو الهاتف', fAll: 'الكل', fReview: 'لديهم تسجيل ينتظرك', fDue: 'عليهم مراجعة سور', fGold: 'الذهبية', fSilver: 'الفضية', fIdle: 'غير نشط منذ 7 أيام', stuSurahs: 'السور', stuStreak: 'أيام متتالية', stuJoined: 'انضم في', stuEmail: 'البريد', stuRecent: 'آخر التسجيلات', stuMapEmpty: 'لا توجد سور معتمدة بعد.', stuPlanNone: 'لا توجد باقة مفعّلة.', stuCalls: 'المكالمات المتبقية', stuNextCall: 'المكالمة القادمة', stuNotes: 'ملاحظات خاصة', stuNotesHelp: 'يراها المعلمون فقط ولا تظهر للطالب أبدًا.', stuNotesSave: 'حفظ الملاحظات', stuSaved: 'تم الحفظ', stuNotesMissing: 'تعذّر الحفظ. شغّل ملف add-student-notes.sql في Supabase أولًا.', stuNoMatch: 'لا يوجد طالب مطابق.', againBanner: 'طلب منك معلّمك مراجعة هذه السورة كاملة من جديد. سجّلها مرة أخرى.', revBadge: 'مراجعة', rvTitle: 'المراجعة', rvPick: 'اضغط على سورة في الخريطة لتسجيل مراجعتها.', rvOk: 'تمّت المراجعة \u2713', rvAgain: 'تحتاج مراجعة أكثر', rvNow: 'تم تسجيلها كمراجَعة', rvNowAgain: 'تم تسجيلها كسورة تحتاج مراجعة أكثر', rvMissing: 'تعذّر الحفظ. شغّل ملف add-revision.sql في Supabase أولًا.', mapReviseHint: 'اضغط على سورة حمراء أو ذهبية ثم سجّلها من جديد لمراجعتها.', hwMapT: 'خريطة حفظك', hwMapP: 'تظهر على خريطتك كل سورة حفظتها. تبقى خضراء ما دامت ثابتة، ثم تتحول إلى الذهبي إذا حان وقت مراجعتها، ثم إلى الأحمر إذا تأخرت. اضغط على سورة ذهبية أو حمراء وسجّلها من جديد لتراجعها، وسيعتمدها معلمك. ويراجع طلاب الباقتين الفضية والذهبية بالطريقة نفسها.', gh10: 'تحديد الكلمات بملاحظة صوتية', gp10: 'قبل أن تقرر، اضغط في النص على الكلمة التي أخطأ فيها الطالب. واضغط على كلمة ثانية لتشمل العلامة ما بينهما. ثم اضغط «سجّل ملاحظة صوتية» وانطق الكلمة كما يجب، ثم اضغط «أضف العلامة». يضغط الطالب على الكلمة فيسمعك.', gh11: 'مواعيد المكالمات (الذهبية)', gp11: 'افتح «مواعيد المكالمات». ألصق رابط الاجتماع مرة واحدة، ويجب أن يبدأ بـ https://. ثم أضف أوقاتك الحرة: اختر اليوم والساعات وعدد الأسابيع للتكرار. يحجز الطلاب من الموقع، ويظهر رقم أحمر عند كل حجز جديد. وبعد المكالمة اضغط «تمّت المكالمة» على ذلك الموعد، فتُخصم مكالمة واحدة من الطالب.', gh12: 'غرفة الانتظار في زوم', gp12: 'فعّل غرفة الانتظار في إعدادات زوم، حتى لا ينضم إلا الطالب صاحب الموعد.', payOnlyOne: 'لديك دفعة بانتظار التأكيد بالفعل.',
    tabPay: 'المدفوعات', payReqs: 'بانتظار التأكيد', payNoReqs: 'لا توجد مدفوعات بانتظار التأكيد.', payAll: 'كل الطلاب', payConfirm: 'تأكيد +شهر', payReject: 'رفض', payExpired: 'منتهي', payNoPlan: 'بدون باقة', payPlus: '+شهر', payUntil: 'حتى',
    gh9: 'المدفوعات', gp9: 'حين يخبرك طالب أنه دفع، افتح «المراجعة» ثم «المدفوعات». تحقق من حسابك ثم اضغط «تأكيد +شهر». ولإضافة شهر بنفسك اضغط «إدارة» بجانب اسم الطالب، ثم اختر الباقة وطريقة الدفع (أو «مجانًا»). الطلاب في أعلى القائمة يحتاجون إلى متابعة: انتهى اشتراكهم أو يقترب من نهايته. عند انتهاء الشهر يُغلق الموقع على الطالب حتى تؤكد الدفعة التالية.',
    welcomeTitle: 'أهلًا بك! إليك طريقة العمل', w1: 'افتح سورة واستمع إلى التلاوة.', w2: 'اقرأ من حفظك وسجّل تلاوتك.', w3: 'يستمع معلمك إلى تسجيلك، ويضع لك علامة خضراء إذا أتقنت.', welcomeClose: 'فهمت', navGuide: 'دليل المعلم', guideTitle: 'دليل المعلم', guideIntro: 'دليل مختصر لمراجعة تسجيلات طلابك.',
    gh1: 'مراجعة تسجيل', gp1: 'افتح صفحة المراجعة. تحت «بانتظار المراجعة» ستجد كل تسجيل جديد، ويُظهر رقم أحمر على «المراجعة» عدد التسجيلات المنتظرة. استمع إليه ثم اختر زرًّا واحدًا.',
    gh2: 'اعتماد', gp2: 'تتحول الآيات التي سجّلها الطالب إلى اللون الأخضر عنده. استخدمه إذا كانت التلاوة صحيحة.',
    gh3: 'اعتماد الخطوة كاملة', gp3: 'يظهر هذا الزر حين يكون التسجيل جزءًا فقط من خطوة في المرحلة. بنقرة واحدة تُعتمد الخطوة كلها، وهو مفيد إذا كان الطالب يحفظ السورة أصلًا ويكتفي بتسجيلها.',
    gh4: 'طلب الإعادة', gp4: 'اكتب ملاحظة قصيرة ثم اضغط الزر. يرى الطالب ملاحظتك في صفحته الرئيسية وفي «تسجيلاتي»، ثم يعيد التسجيل.',
    gh5: 'الملاحظات', gp5: 'الملاحظة اختيارية. يراها الطالب تحت التسجيل في صفحة «تسجيلاتي».',
    gh6: 'طلابك', gp6: 'افتح تبويب الطلاب لترى الجميع. ابحث بالاسم، أو استعمل المرشّحات لإظهار من ينتظر المراجعة، أو يحتاج مراجعة، أو من هو في الباقة الذهبية أو الفضية، أو لم يكن نشطًا منذ 7 أيام. اضغط على طالب لتفتح ملفه: أرقامه الأساسية، وخريطة حفظه، وتسجيلاته، وباقته، وملاحظاتك الخاصة التي لا يراها الطلاب أبدًا.',
    gh7: 'المسار والألوان', gp7: 'تُفتح المراحل واحدة بعد الأخرى، ويرى الطالب المراحل التي أنهاها والمرحلة التي يعمل عليها. وتنتهي السورة المقسّمة إلى خطوات بخطوة «تلاوة كاملة». أنشئ المراحل وعدّلها من «بناء المسار». وعندما يطلب الطالب سورة يختارها بنفسه يظهر الطلب في المراجعة، وتحدد أنت الآيات.',
    gh8: 'المراجعة', gp8: 'تتحول السورة المحفوظة إلى الذهبي ثم الأحمر عندما يحين وقت مراجعتها. وتطول المدة مع كل مراجعة جيدة: في البداية نحو 4 و7 أيام، ثم 10 و14، ثم 21 و30، ثم 45 و60. يسجّلها الطالب من جديد وتعتمدها أنت. وبعد المكالمة افتح ملف الطالب، واضغط على السورة في الخريطة، ثم اختر «تمّت المراجعة ✓» أو «تحتاج مراجعة أكثر». ولا يرى الطالب أكثر من 5 سور حمراء في وقت واحد.', celebTitle: 'ما شاء الله!', celebOne: 'أتممت حفظ: {name}.', celebMany: 'خطوات جديدة أتممت حفظها: {n}.', celebClose: 'متابعة', tajOn: 'ألوان التجويد', tajGuide: 'دليل الألوان', tajNote: 'ألوان التجويد تظهر في نص حفص فقط.',
    tj_g: 'غُنّة', tj_f: 'إخفاء', tj_c: 'إخفاء شفوي', tj_i: 'إقلاب', tj_w: 'إدغام شفوي', tj_a: 'إدغام بغُنّة', tj_u: 'إدغام بغير غُنّة', tj_d: 'إدغام المتماثلين أو المتجانسين أو المتقاربين',
    tj_q: 'قلقلة', tj_n: 'مدّ طبيعي (حركتان)', tj_p: 'مدّ جائز (2 أو 4 أو 6)', tj_m: 'مدّ لازم (6 حركات)', tj_o: 'مدّ واجب (4 أو 5)', tj_h: 'حروف لا تُنطق',
    myGoalsTitle: 'سور اخترتها بنفسي', myGoalsHelp: 'تريد حفظ سورة ليست في مسار معلمك؟ أضفها هنا وتابع تقدّمك فيها بالطريقة نفسها.',
    myGoalsNone: 'لا شيء هنا بعد.', addGoal: 'أضف السورة', removeGoal: 'إزالة', addToGoals: '+ أضفها إلى قائمتي', inMyGoals: 'في قائمتي ✓', wholeOrRange: 'اتركه فارغًا للسورة كاملة', approveWhole: '\u2713 اعتماد الخطوة كاملة', approveWholeHelp: 'اعتماد الخطوة كاملة، وإن كان التسجيل يغطي جزءًا منها فقط', wholeSurah: 'كل آيات هذه الخطوة', teachHeroNone: 'لا توجد تسجيلات تنتظر المراجعة. أنهيت كل شيء.', teachHeroN: 'تسجيلات تنتظر مراجعتك: {n}', reviewBtn: 'مراجعة التسجيلات', goalShow: 'عرض السور', stMemorized: 'محفوظة', stAlmost: 'قيد الإتقان', seeGoal: 'كل الخطوات', partAyahs: 'الآيات {a}–{b}', previewSoon: 'فيديو قصير يشرح لك الخطوات سيظهر هنا قريبًا.', browse: 'تصفّح السور', riwayaMenu: 'الرواية', loginShort: 'دخول', askErr: 'لم يُرسل الطلب. ربما لديك طلبات أخرى تنتظر معلّمك. حاول لاحقًا.', recReplace: 'لديك تسجيل لم ترسله بعد. هل تريد أن تسجّل من جديد بدلًا منه؟', confBadT: 'هذا الرابط لم يعد يعمل', confBadP: 'انتهت مدته أو سبق استعماله. قد يكون بريدك مؤكَّدًا بالفعل، فجرّب تسجيل الدخول أولًا. فإن لم ينجح ذلك فأنشئ الحساب من جديد ليصلك رابط آخر.', playAyah: 'استمع إلى الآية {a}',
  },
};

/* ---- words for the memorization check (call page, "surahs I know", places to fix) ---- */
Object.assign(I18N.en, {
  knTitle: 'Surahs I already know', knIntro: 'Tick what you have already memorized. Your teacher will listen to you on a call and turn those surahs green, so you do not start from zero.',
  knPart: 'If you know only part of a surah, tick it anyway. Your teacher will check the part you know.',
  knAll: 'Tick all', knNone: 'Untick all', knSave: 'Save my list', knSaving: 'Saving\u2026', knSavedB: 'Saved', knCount: '{n} ticked', knGreen: 'Already green', knErr: 'This could not be saved. Please try again in a moment.',
  knBookHead: 'Book your check call', knBookHelp: 'This call is included in your plan and does not use up any other calls. Choose a time, shown in your own time zone.',
  knFirst: 'Tick your surahs and save the list first. Then you can choose a time.', knYours: 'Your check call', knDone: 'You have used your check call.', knStill: 'Surahs still waiting to be heard: {n}. Your teacher can open another call for you.',
  knBookOff: 'Booking is not available right now. Please message your teacher.', knSlotGone: 'That time could not be booked. Please choose another.', knLate: 'The call is less than 12 hours away. Please message your teacher to change it.',
  khTitle: 'Have you already memorized some of the Quran?', khText: 'You do not have to start from zero. Tick the surahs you know and recite them to your teacher on a call.', khBtn: 'Yes, choose my surahs', khNo: 'No, I am starting fresh',
  khBook: 'Your list is saved. Now book your check call.', khBookBtn: 'Choose a time', khSee: 'See details', knLink: 'I already know more surahs',
  fxTitle: 'Places to fix', fxIntro: 'Your teacher marked these words on the call. Practise them, then send a recording. They do not stop you from moving forward.', fxBtn: 'Practise and record', fxN: '{n} to fix', fxCard: 'Your teacher marked words here on the call', fxAgain: 'Your teacher asked you to memorize this surah again.',
  wtTitle: 'Waiting for your call', legFix: 'Places to fix',
  csBtn: 'Start call session', csTitle: 'Call session', csBack: 'Student page', csMap: 'Tap the surah they are reciting', csWait: 'Not heard yet', csOther: 'Another surah\u2026', csEmpty: 'This student has no surahs on the map yet. Choose one from the list.',
  csHint: 'Tap a word to mark a mistake. Tap it again to remove the mark. Tap an ayah number to mark the whole ayah.', csPrev: 'Dotted words were marked last time.', csMarks: 'Marked ayahs: {n}',
  csGood: 'Good', csGoodS: 'All green', csFix: 'Good except mistakes', csFixS: 'Marked ayahs to fix', csNo: 'Not memorized', csNoS: 'Learn it again',
  csSaved: 'Saved: {s}', csUndo: 'Undo the last result', csUndoQ: 'Remove the last result for {s}?', csLast: 'Last call result: {r}, {d}', csAllHeard: 'You have heard every surah on their list.', csAyahs: 'Ayahs heard', csRange: 'Please check the ayah numbers.',
  csMissing: 'This page needs a small database update first. Run add-call-checks.sql in Supabase.', csMore: 'Allow another check call', csMoreOk: 'The student can now book another check call.', ctCheck: 'check call', ctOpenMap: 'Open their map',
  gh13: 'Checking surahs on a call', gp13: 'A student who already knows some surahs ticks them and books one check call, included in every plan. During the call, open Students, choose the student and press Start call session (or press Open their map in Call times). Tap a surah, tap the words they get wrong, then choose Good, Good except mistakes, or Not memorized. The student sees the marked words on My map and sends you a recording of those ayahs. You can use the same page in your normal Gold calls.',
});
Object.assign(I18N.ar, {
  knTitle: 'سور أحفظها من قبل', knIntro: 'اختر السور التي تحفظها. سيستمع إليك معلمك في مكالمة ويعتمدها لك، فلا تبدأ من الصفر.',
  knPart: 'إن كنت تحفظ جزءًا من السورة فقط فاخترها أيضًا، وسيستمع معلمك إلى الجزء الذي تحفظه.',
  knAll: 'اختر الكل', knNone: 'ألغِ الكل', knSave: 'احفظ قائمتي', knSaving: 'جارٍ الحفظ\u2026', knSavedB: 'تم الحفظ', knCount: 'السور المختارة: {n}', knGreen: 'معتمدة', knErr: 'تعذّر الحفظ. حاول مرة أخرى بعد قليل.',
  knBookHead: 'احجز مكالمة الاستماع', knBookHelp: 'هذه المكالمة ضمن باقتك ولا تُخصم من مكالماتك الأخرى. اختر وقتًا، والأوقات حسب توقيتك.',
  knFirst: 'اختر سورك واحفظ القائمة أولًا، ثم اختر الوقت.', knYours: 'موعد مكالمة الاستماع', knDone: 'لقد استعملت مكالمة الاستماع.', knStill: 'سور لم يُستمع إليها بعد: {n}. يمكن لمعلمك أن يفتح لك مكالمة أخرى.',
  knBookOff: 'الحجز غير متاح الآن. راسل معلمك من فضلك.', knSlotGone: 'تعذّر حجز هذا الوقت. اختر وقتًا آخر.', knLate: 'بقي على المكالمة أقل من 12 ساعة. راسل معلمك لتغييرها.',
  khTitle: 'هل تحفظ شيئًا من القرآن من قبل؟', khText: 'لا حاجة إلى أن تبدأ من الصفر. اختر السور التي تحفظها واقرأها على معلمك في مكالمة.', khBtn: 'نعم، أختار سوري', khNo: 'لا، سأبدأ من البداية',
  khBook: 'حُفظت قائمتك. احجز الآن مكالمة الاستماع.', khBookBtn: 'اختر وقتًا', khSee: 'التفاصيل', knLink: 'أحفظ سورًا أخرى',
  fxTitle: 'مواضع تحتاج إلى تصحيح', fxIntro: 'وضع معلمك علامة على هذه الكلمات في المكالمة. تدرّب عليها ثم أرسل تسجيلًا. وهي لا تمنعك من متابعة الحفظ.', fxBtn: 'تدرّب وسجّل', fxN: 'للتصحيح: {n}', fxCard: 'وضع معلمك علامات هنا في المكالمة', fxAgain: 'طلب منك معلمك أن تحفظ هذه السورة من جديد.',
  wtTitle: 'في انتظار المكالمة', legFix: 'فيها مواضع للتصحيح',
  csBtn: 'ابدأ جلسة المكالمة', csTitle: 'جلسة المكالمة', csBack: 'صفحة الطالب', csMap: 'اضغط على السورة التي يقرؤها الطالب', csWait: 'لم يُستمع إليها بعد', csOther: 'سورة أخرى\u2026', csEmpty: 'لا توجد سور في خريطة هذا الطالب بعد. اختر سورة من القائمة.',
  csHint: 'اضغط على الكلمة لتضع عليها علامة خطأ، واضغط عليها مرة ثانية لإزالتها. واضغط على رقم الآية لتشمل العلامة الآية كلها.', csPrev: 'الكلمات المنقّطة عليها علامة من المرة الماضية.', csMarks: 'الآيات التي عليها علامة: {n}',
  csGood: 'متقنة', csGoodS: 'تُعتمد كلها', csFix: 'متقنة إلا الأخطاء', csFixS: 'تبقى الآيات المعلَّمة للتصحيح', csNo: 'غير محفوظة', csNoS: 'يحفظها من جديد',
  csSaved: 'تم الحفظ: {s}', csUndo: 'تراجع عن آخر نتيجة', csUndoQ: 'هل تريد حذف آخر نتيجة لسورة {s}؟', csLast: 'نتيجة آخر مكالمة: {r}، {d}', csAllHeard: 'استمعت إلى كل السور في قائمة الطالب.', csAyahs: 'الآيات المسموعة', csRange: 'تحقق من أرقام الآيات.',
  csMissing: 'تحتاج هذه الصفحة إلى تحديث صغير لقاعدة البيانات أولًا. شغّل الملف add-call-checks.sql في Supabase.', csMore: 'اسمح بمكالمة استماع أخرى', csMoreOk: 'يمكن للطالب الآن حجز مكالمة استماع أخرى.', ctCheck: 'مكالمة استماع', ctOpenMap: 'افتح خريطته',
  gh13: 'الاستماع إلى السور في المكالمة', gp13: 'الطالب الذي يحفظ سورًا من قبل يختارها ويحجز مكالمة استماع واحدة، وهي ضمن كل الباقات. أثناء المكالمة افتح صفحة الطلاب واختر الطالب واضغط على «ابدأ جلسة المكالمة» (أو «افتح خريطته» في صفحة المواعيد). اضغط على السورة، ثم على الكلمات التي يخطئ فيها، ثم اختر: متقنة، أو متقنة إلا الأخطاء، أو غير محفوظة. يرى الطالب الكلمات المعلَّمة في خريطة حفظه ويرسل لك تسجيلًا لتلك الآيات. ويمكنك استعمال الصفحة نفسها في مكالمات الباقة الذهبية.',
});

/* ---- words for the map and the "surahs I already know" page ---- */
Object.assign(I18N.en, {
  hvTitle: 'See how your teacher corrects you', hvText: 'In 26 seconds: you recite, your teacher listens, and you see exactly what to fix.', hvPlay: 'Play the video',
  phCard: 'Huffaz on your phone', phTitle: 'Keep Huffaz on your phone', phTitlePc: 'Get a message from Huffaz', phTitleT: 'Know when a student needs you',
  phText: 'Get a message when your teacher answers your recording, and a reminder when a surah needs revision.', phTextT: 'Get a message when a student joins, sends a recording or pays.',
  phOnBtn: 'Turn on notifications', phAddBtn: 'Add to home screen', phAddPc: 'Add to this computer', phNot: 'Not now', phNotif: 'Notifications',
  phDone: 'Notifications are on. You will get the first message in a moment.', phDenied: 'Notifications are blocked for this site. Allow them in your browser or phone settings, then come back here.', phAskAgain: 'Please tap “Allow” when the question appears.', phLater: 'Notifications are not ready yet. Please try again later.', phFail: 'It did not work. Please check your connection and try again.',
  phIos1: 'Tap the Share button {share} (you may need to tap ••• first).', phIos2: 'Choose “Add to Home Screen”, then “Add”.', phIos3: 'Open Huffaz from the new icon and log in one more time.', phIos4: 'Tap “Turn on notifications”.',
  phAnd1: 'Open the browser menu ⋮ at the top.', phAnd2: 'Choose “Add to Home screen” or “Install app”.', phAnd3: 'Open Huffaz from the new icon.',
  phApp1: 'You are inside another app (like Instagram or Facebook). Tap ••• or ⋮ in the corner.', phApp2: 'Choose “Open in browser”.', phApp3: 'Log in there, then add Huffaz to your phone.',
  phPc1: 'In Chrome or Edge, look for the small install icon at the end of the address bar.', phPc2: 'Click it, then click “Install”.',
  nsOne: 'New student', nsMany: '{n} new students', nsSee: 'See', nsTag: 'New',
  phAsk: 'Trouble paying?', phGo: 'Contact us', phMsg: 'Salam, I need help with the payment on hifzreview.com.',
  audioBad: 'This recording could not be played on this device.', recSilent: 'We could not hear anything in this recording. Check that your microphone is on and is the right one, then record again.',
  pyMonth: 'Received this month', pyFrom: '{n} payments', pyFrom1: '1 payment', pyActive: 'Active students', pyHist: 'Payment history', pyNoHist: 'No payments saved yet.', pyCash: 'Cash', pyFree: 'Free', pyBankS: 'Bank transfer', pyWuMg: 'Western Union / MoneyGram',
  pyTitle: 'Add 1 month of {p}', pyHow: 'How did they pay?', pyAmount: 'Amount received', pyNew: 'New end date', pySave: 'Add the month', pyCancel: 'Cancel', pyNoTable: 'The month was added, but the payment method could not be saved. Run add-payments.sql in Supabase.', pyRemind: 'Remind on WhatsApp', pyHello: 'Write on WhatsApp',
  pyMsgSoon: 'Salam {name}, your Huffaz plan ends on {d}. To keep going without a break, you can renew here: hifzreview.com/pay. Thank you!', pyMsgEnd: 'Salam {name}, your Huffaz plan ended on {d}. Your progress is saved. When you are ready to continue, you can renew here: hifzreview.com/pay', pyMsgNew: 'Salam {name}, welcome to Huffaz! Do you need any help choosing a plan or getting started?',
  tsTab: 'Test accounts', tsTag: 'Test', tsSw: 'Test account', tsHelp: 'Kept apart from your real students. Payments are not counted.', tsChild: 'Follows {n}, who is a test account.', tsNone: 'No real students yet. When someone signs up, they will appear here.',
  pmAll: 'All', pmNeed: 'Needs attention', pmOn: 'Active', pmManage: 'Manage', pmClose: 'Close', pmLeft: '{n} days left', pmLast: 'Last day today', pmLeft1: '1 day left', pmEnded: 'Ended {d}', pmNever: 'Never had a plan', pmReqN: 'Payments to confirm', pmNoReq: 'No payments waiting for you to confirm.', pmAddH: 'Add one month', pmCallsH: 'Calls', pmCallsLeft: 'Calls left: {n}', pmNextH: 'Next call', pmFind: 'Search a student', pmNone: 'No students here.',
  pmAsk: 'Add 1 month of {p} to {name}? The new end date is {d}.', pmSwitch: 'This also changes the plan from {a} to {b}.', pmCallAsk: 'Mark one call with {name} as done? Calls left will go from {a} to {b}.', pmRejAsk: 'Reject the payment notice from {name}?',
  recBroken: 'This recording did not work on your device. Please press Record and try again.',
  mpKnown: '{a} of 114 surahs', mpTap: 'Tap a surah to see it.', mpAdd: 'I already know more surahs', mpClose: 'Close',
  mpFix1: '1 ayah to fix', mpFixN: '{n} ayahs to fix', mpAgain: 'Your teacher asked you to memorize it again', mpStrong: 'Strong', mpSoon: 'Revise soon', mpNow: 'Revise now', mpNot: 'Not yet', mpNotL: 'Not memorized yet',
  mpPart: '{a} of {b} ayahs memorized', mpWaitS: 'On your call', mpWaitL: 'Waiting to be heard on your call', mpFixBtn: 'Fix it now', mpRevBtn: 'Revise', mpOpen: 'Open',
  knS1: 'Tick your surahs', knS2: 'Book a call', knS3: 'Recite, and they turn green', knMore: 'Show more hizbs', knPick: 'Which surahs do you know?', knOf: '{a} of {b}',
});
Object.assign(I18N.ar, {
  hvTitle: 'شاهد كيف يصحح لك معلمك', hvText: 'في 26 ثانية: تقرأ، ويستمع إليك معلمك، وترى بالضبط ما عليك تصحيحه.', hvPlay: 'تشغيل الفيديو',
  phCard: 'حُفَّاظ على هاتفك', phTitle: 'احتفظ بحُفَّاظ على هاتفك', phTitlePc: 'تلقَّ رسائل حُفَّاظ', phTitleT: 'اعرف متى يحتاج إليك الطالب',
  phText: 'تصلك رسالة عندما يجيب معلمك على تسجيلك، وتذكير عندما تحتاج سورة إلى مراجعة.', phTextT: 'تصلك رسالة عندما ينضم طالب أو يرسل تسجيلًا أو يدفع.',
  phOnBtn: 'تشغيل الإشعارات', phAddBtn: 'إضافة إلى الشاشة الرئيسية', phAddPc: 'إضافة إلى هذا الحاسوب', phNot: 'ليس الآن', phNotif: 'الإشعارات',
  phDone: 'تم تشغيل الإشعارات. ستصلك أول رسالة بعد لحظات.', phDenied: 'الإشعارات محظورة لهذا الموقع. اسمح بها من إعدادات المتصفح أو الهاتف ثم عد إلى هنا.', phAskAgain: 'اضغط «سماح» عندما يظهر السؤال.', phLater: 'الإشعارات غير جاهزة بعد. حاول لاحقًا.', phFail: 'لم ينجح الأمر. تحقق من الاتصال وحاول مرة أخرى.',
  phIos1: 'اضغط زر المشاركة {share} (قد تحتاج إلى الضغط على ••• أولًا).', phIos2: 'اختر «إضافة إلى الشاشة الرئيسية» ثم «إضافة».', phIos3: 'افتح حُفَّاظ من الأيقونة الجديدة وسجّل الدخول مرة أخرى.', phIos4: 'اضغط «تشغيل الإشعارات».',
  phAnd1: 'افتح قائمة المتصفح ⋮ في الأعلى.', phAnd2: 'اختر «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».', phAnd3: 'افتح حُفَّاظ من الأيقونة الجديدة.',
  phApp1: 'أنت داخل تطبيق آخر (مثل إنستغرام أو فيسبوك). اضغط ••• أو ⋮ في الزاوية.', phApp2: 'اختر «فتح في المتصفح».', phApp3: 'سجّل الدخول هناك، ثم أضف حُفَّاظ إلى هاتفك.',
  phPc1: 'في كروم أو إيدج، ابحث عن أيقونة التثبيت الصغيرة في نهاية شريط العنوان.', phPc2: 'اضغط عليها ثم اضغط «تثبيت».',
  nsOne: 'طالب جديد', nsMany: 'طلاب جدد: {n}', nsSee: 'عرض', nsTag: 'جديد',
  phAsk: 'تواجه مشكلة في الدفع؟', phGo: 'تواصل معنا', phMsg: 'السلام عليكم، أحتاج إلى مساعدة في الدفع على hifzreview.com.',
  audioBad: 'تعذّر تشغيل هذا التسجيل على هذا الجهاز.', recSilent: 'لا يوجد صوت في هذا التسجيل. تأكد من أن الميكروفون يعمل وأنه الميكروفون الصحيح، ثم سجّل مرة أخرى.',
  pyMonth: 'المبلغ المستلم هذا الشهر', pyFrom: 'عدد الدفعات: {n}', pyFrom1: 'دفعة واحدة', pyActive: 'الطلاب المشتركون', pyHist: 'سجل الدفعات', pyNoHist: 'لا توجد دفعات محفوظة بعد.', pyCash: 'نقدًا', pyFree: 'مجانًا', pyBankS: 'تحويل بنكي', pyWuMg: 'ويسترن يونيون / موني غرام',
  pyTitle: 'إضافة شهر: الباقة {p}', pyHow: 'كيف دفع الطالب؟', pyAmount: 'المبلغ المستلم', pyNew: 'تاريخ الانتهاء الجديد', pySave: 'أضف الشهر', pyCancel: 'إلغاء', pyNoTable: 'أُضيف الشهر، لكن تعذّر حفظ طريقة الدفع. شغّل الملف add-payments.sql في Supabase.', pyRemind: 'ذكّره عبر واتساب', pyHello: 'راسله عبر واتساب',
  pyMsgSoon: 'السلام عليكم {name}، ينتهي اشتراكك في حُفَّاظ يوم {d}. لتتابع الحفظ دون انقطاع يمكنك التجديد من هنا: hifzreview.com/pay وشكرًا لك.', pyMsgEnd: 'السلام عليكم {name}، انتهى اشتراكك في حُفَّاظ يوم {d}. تقدّمك محفوظ، ويمكنك التجديد متى شئت من هنا: hifzreview.com/pay', pyMsgNew: 'السلام عليكم {name}، أهلًا بك في حُفَّاظ. هل تحتاج إلى مساعدة في اختيار الباقة أو في البداية؟',
  tsTab: 'حسابات تجريبية', tsTag: 'تجريبي', tsSw: 'حساب تجريبي', tsHelp: 'يظهر منفصلًا عن طلابك الحقيقيين، ولا تُحسب دفعاته.', tsChild: 'يتبع حساب {n}، وهو حساب تجريبي.', tsNone: 'لا يوجد طلاب حقيقيون بعد. سيظهر هنا كل من ينشئ حسابًا.',
  pmAll: 'الكل', pmNeed: 'تحتاج إلى متابعة', pmOn: 'مفعّلة', pmManage: 'إدارة', pmClose: 'إغلاق', pmLeft: 'الأيام المتبقية: {n}', pmLast: 'اليوم هو الأخير', pmLeft1: 'بقي يوم واحد', pmEnded: 'انتهت في {d}', pmNever: 'لم يشترك بعد', pmReqN: 'دفعات تنتظر التأكيد', pmNoReq: 'لا توجد دفعات تنتظر تأكيدك.', pmAddH: 'أضف شهرًا', pmCallsH: 'المكالمات', pmCallsLeft: 'المكالمات المتبقية: {n}', pmNextH: 'المكالمة القادمة', pmFind: 'ابحث عن طالب', pmNone: 'لا يوجد طلاب هنا.',
  pmAsk: 'هل تريد إضافة شهر من الباقة {p} إلى {name}؟ تاريخ الانتهاء الجديد: {d}.', pmSwitch: 'سيتغير الاشتراك أيضًا من {a} إلى {b}.', pmCallAsk: 'هل تمت مكالمة مع {name}؟ سيتغير عدد المكالمات المتبقية من {a} إلى {b}.', pmRejAsk: 'هل تريد رفض إشعار الدفع من {name}؟',
  recBroken: 'لم ينجح هذا التسجيل على جهازك. اضغط على زر التسجيل وحاول مرة أخرى.',
  mpKnown: 'السور: {a} من 114', mpTap: 'اضغط على سورة لترى حالتها.', mpAdd: 'أحفظ سورًا أخرى', mpClose: 'إغلاق',
  mpFix1: 'آية واحدة للتصحيح', mpFixN: 'آيات للتصحيح: {n}', mpAgain: 'طلب منك معلمك أن تحفظها من جديد', mpStrong: 'ثابتة', mpSoon: 'راجعها قريبًا', mpNow: 'راجعها الآن', mpNot: 'ليس بعد', mpNotL: 'لم تحفظها بعد',
  mpPart: 'حفظت {a} من {b} آيات', mpWaitS: 'في المكالمة', mpWaitL: 'تنتظر الاستماع إليها في المكالمة', mpFixBtn: 'صحّحها الآن', mpRevBtn: 'راجعها', mpOpen: 'افتح',
  knS1: 'اختر سورك', knS2: 'احجز مكالمة', knS3: 'اقرأها فتُعتمد لك', knMore: 'اعرض أحزابًا أخرى', knPick: 'ما السور التي تحفظها؟', knOf: '{a} من {b}',
});

/* ---------------- state ---------------- */
const store = {   // browser memory for small preferences; never crashes if the browser blocks it
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
};
let lang = store.get('lang') ||
  ((navigator.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en');
let riwaya = store.get('riwaya') === 'warsh' ? 'warsh' : 'hafs';   // which recitation style the person studies
document.documentElement.setAttribute('data-riwaya', riwaya);
let session = null;
let unsentRec = false;   // true while a recording is on the page and not sent yet: the page must not redraw
let profile = null;
let surahs = [];                 // list of 114
const surahCache = {};           // number -> {ar:[], en:[]}
let coveredAt = {};             // surah -> {ayah: last approval time (ms)}
let revCount = {};                // surah -> how many different days it was revised with an approved revision recording
let redCache = null;
let revMap = {};                  // surah -> { status: 'ok' | 'again', at } set by the teacher after a call
let coveredSpans = {};            // surah -> [[from,to], ...] of approved recordings (to know when a whole surah was recited in one go)
let covered = {};                // surah -> Set(ayah) approved for this student

const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad3 = (n) => String(n).padStart(3, '0');
const isTeacher = () => profile && (profile.role === 'teacher' || profile.role === 'admin');
const surahName = (n) => { const s = surahs[n - 1]; return s ? (lang === 'ar' ? s.name : s.englishName) : ''; };
const ayahCount = (n) => (riwaya === 'warsh' && warshData && warshData.counts[n]) || (surahs[n - 1] ? surahs[n - 1].numberOfAyahs : 0);
const fmtDate = (d) => new Date(/^\d{4}-\d\d-\d\d$/.test(d) ? d + 'T12:00:00' : d).toLocaleDateString(lang === 'ar' ? 'ar-MA' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/* date with the time, so two recordings of the same surah on the same day can be told apart */
const fmtDateTime = (d) => `${fmtDate(d)}${lang === 'ar' ? '\u060c' : ','} <bdi>${new Date(d).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</bdi>`;

/* English meaning of each surah name (checked list, index 0 = surah 1) */
const SURAH_MEANING = [
  'The Opening',
  'The Cow',
  'The Family of Imran',
  'The Women',
  'The Table Spread',
  'The Cattle',
  'The Heights',
  'The Spoils of War',
  'The Repentance',
  'Jonah',
  'Hud',
  'Joseph',
  'The Thunder',
  'Abraham',
  'The Rocky Tract',
  'The Bee',
  'The Night Journey',
  'The Cave',
  'Mary',
  'Ta-Ha',
  'The Prophets',
  'The Pilgrimage',
  'The Believers',
  'The Light',
  'The Criterion',
  'The Poets',
  'The Ant',
  'The Stories',
  'The Spider',
  'The Romans',
  'Luqman',
  'The Prostration',
  'The Combined Forces',
  'Sheba',
  'The Originator',
  'Ya-Sin',
  'Those Ranged in Ranks',
  'Sad',
  'The Groups',
  'The Forgiver',
  'Explained in Detail',
  'The Consultation',
  'The Ornaments of Gold',
  'The Smoke',
  'The Kneeling',
  'The Sand Dunes',
  'Muhammad',
  'The Victory',
  'The Rooms',
  'Qaf',
  'The Winnowing Winds',
  'The Mount',
  'The Star',
  'The Moon',
  'The Most Merciful',
  'The Inevitable',
  'The Iron',
  'The Pleading Woman',
  'The Exile',
  'The Woman Tested',
  'The Ranks',
  'Friday',
  'The Hypocrites',
  'Mutual Loss and Gain',
  'Divorce',
  'Prohibition',
  'The Sovereignty',
  'The Pen',
  'The Inevitable Reality',
  'The Ascending Stairways',
  'Noah',
  'The Jinn',
  'The Wrapped One',
  'The Cloaked One',
  'The Resurrection',
  'The Human',
  'Those Sent Forth',
  'The Great News',
  'Those Who Pull Out',
  'He Frowned',
  'The Folding Up',
  'The Shattering',
  'Those Who Cheat',
  'The Splitting Open',
  'The Constellations',
  'The Nightly Visitor',
  'The Most High',
  'The Overwhelming Event',
  'The Dawn',
  'The City',
  'The Sun',
  'The Night',
  'The Morning Brightness',
  'The Relief',
  'The Fig',
  'The Clinging Clot',
  'The Night of Decree',
  'The Clear Proof',
  'The Earthquake',
  'The Charging Horses',
  'The Striking Calamity',
  'Competing for More',
  'The Passage of Time',
  'The Slanderer',
  'The Elephant',
  'Quraysh',
  'Small Kindnesses',
  'Abundance',
  'The Disbelievers',
  'Divine Support',
  'The Palm Fiber',
  'Sincerity',
  'The Daybreak',
  'Mankind'
];

/* ---------------- data helpers ---------------- */
async function fetchAll(make) {   // the database gives at most 1000 rows per answer: ask again until the end
  let all = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await make().range(from, from + 999);
    if (error) return { data: null, error };
    all = all.concat(data || []);
    if (!data || data.length < 1000) return { data: all, error: null };
  }
}
async function loadSurahList() {
  if (surahs.length) return;
  let j = null;
  for (let i = 0; i < 2 && !j; i++) {
    try {
      const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 12000);
      const r = await fetch('https://api.alquran.cloud/v1/surah', { signal: ctl.signal }); clearTimeout(tm);
      if (!r.ok) throw new Error('surah list ' + r.status);
      j = await r.json();
    } catch (e) { console.error('surah list', e); }
  }
  if (!j || !j.data) throw new Error('surah list unavailable');
  surahs = j.data;
  surahs.forEach((x, i) => { if (SURAH_MEANING[i]) x.englishNameTranslation = SURAH_MEANING[i]; });   // our own checked English meanings
}

async function loadSurah(n) {
  if (surahCache[n]) return surahCache[n];
  const r = await fetch(`https://api.alquran.cloud/v1/surah/${n}/editions/quran-uthmani,en.sahih`);
  if (!r.ok) throw new Error('surah text ' + r.status);
  const j = await r.json();
  const ar = j.data[0].ayahs.map((a) => a.text);
  const en = j.data[1].ayahs.map((a) => a.text);
  const meta = j.data[0].ayahs.map((a) => ({ ruku: a.ruku, page: a.page }));
  // The API puts the Basmala at the start of ayah 1 for most surahs; show it separately instead.
  if (n !== 1 && n !== 9 && ar[0]) ar[0] = ar[0].split(' ').slice(4).join(' ');
  surahCache[n] = { ar, en, meta };
  return surahCache[n];
}

let warshData = null;   // { texts: {surah: [ayah, ...]}, counts: {surah: n} }
async function ensureWarsh() {
  if (warshData) return warshData;
  const r = await fetch(CONFIG.WARSH_DATA_URL);
  if (!r.ok) throw new Error('Warsh data failed to load');
  const rows = await r.json();
  const texts = {};
  rows.forEach((x) => {
    (texts[x.sura_no] = texts[x.sura_no] || [])[x.aya_no - 1] = String(x.aya_text).replace(/[\s\u00a0]*[\u0660-\u06690-9]+\s*$/, '');   // drop the ayah number the file puts at the end
  });
  const counts = {};
  Object.keys(texts).forEach((k) => { counts[k] = texts[k].length; });
  warshData = { texts, counts };
  return warshData;
}

// text of one surah in the chosen riwaya: { ar: [...], en: [...] }
async function loadAyahs(n, rw) {
  if (rw === 'warsh') { const w = await ensureWarsh(); return { ar: w.texts[n] || [], en: [] }; }
  return loadSurah(n);
}

let sub = null, subKnown = false;
const hasAccess = () => !session || isTeacher() || !subKnown || !!(sub && sub.paid_until >= new Date().toISOString().slice(0, 10));
/* teacher to-do counts: recordings and payments waiting */
let todo = { rec: 0, pay: 0, goal: 0, call: 0, stu: 0 };
const todoN = () => todo.rec + todo.pay + todo.goal + todo.call + todo.stu;
/* teacher: students who joined since the Students page was last opened (test accounts do not count) */
let newStu = new Set(), newStuTop = '';   // who gets the "New" tag, and the newest join time we know of
const stuKey = (k) => k + '_' + (session ? session.user.id : '');
const stuGet = (k) => { try { return localStorage.getItem(stuKey(k)) || ''; } catch (e) { return ''; } };
const stuSet = (k, v) => { try { localStorage.setItem(stuKey(k), v); } catch (e) { /* ignore */ } };
async function countNewStudents() {
  const since = stuGet('seenstu') || new Date(Date.now() - 3 * 864e5).toISOString();   // a browser that has never looked shows the last 3 days
  const { data, error } = await db.from('profiles').select('*').eq('role', 'student').gt('created_at', since).order('created_at', { ascending: false }).limit(50);
  if (error || !data || !data.length) return 0;
  let tests = new Set();
  try { const x = await db.from('test_accounts').select('student_id'); tests = new Set(((x && x.data) || []).map((y) => y.student_id)); } catch (e) { /* before add-test-accounts.sql */ }
  const list = data.filter((p) => !tests.has(p.id) && !(p.parent_id && tests.has(p.parent_id)));
  if (!list.length) return 0;
  newStuTop = list[0].created_at;
  list.forEach((p) => newStu.add(p.id));
  const told = stuGet('toldstu'), fresh = list.filter((p) => !told || Date.parse(p.created_at) > Date.parse(told));
  if (fresh.length) showNewStudent(fresh); else hideNewStudent();
  return list.length;
}
function hideNewStudent() { const el = document.getElementById('newstu'); if (el) el.remove(); }
function showNewStudent(list) {   // the small message at the top of the screen, once for each new student
  if (path() === '/students' || path().startsWith('/session/')) return;   // the list shows them already, and a call must not be disturbed
  const key = lang + list.map((p) => p.id).join(), old = document.getElementById('newstu');
  if (old && old.dataset.key === key) return;
  hideNewStudent();
  const el = document.createElement('div');
  el.id = 'newstu'; el.className = 'newstu'; el.dataset.key = key; el.setAttribute('role', 'status');
  el.innerHTML = `<span class="avatar">${esc((list[0].full_name || list[0].email || '?').trim().charAt(0).toUpperCase())}</span>
    <div class="grow"><b>${esc(list.length > 1 ? t('nsMany').replace('{n}', list.length) : t('nsOne'))}</b><span><bdi>${esc(list.map((p) => p.full_name || p.email || '\u2014').slice(0, 3).join(lang === 'ar' ? '\u060c ' : ', '))}</bdi></span></div>
    <a class="btn small primary" href="/students">${t('nsSee')}</a><button class="hx" aria-label="${esc(t('mpClose'))}">\u00d7</button>`;
  document.body.appendChild(el);
  el.querySelector('.hx').onclick = () => { stuSet('toldstu', newStuTop); hideNewStudent(); };
}
function seenStudents(list) {   // the Students page is open: the red number goes away, the "New" tags stay for this visit
  const top = list.map((p) => p.created_at).filter(Boolean).sort((a, b) => Date.parse(b) - Date.parse(a))[0];
  if (top) { stuSet('seenstu', top); stuSet('toldstu', top); }
  hideNewStudent();
  if (todo.stu) { todo.stu = 0; document.title = (todoN() ? `(${todoN()}) ` : '') + document.title.replace(/^\(\d+\) /, ''); renderHeader(); }
}
const bookKey = () => 'seenbook_' + (session ? session.user.id : '');
/* student: recordings the teacher reviewed since the student last opened "My recordings" */
let myNew = 0, myCallNew = 0;
const callKey = () => 'seencall_' + (session ? session.user.id : '');
const seenKey = () => 'seenrev_' + (session ? session.user.id : '');
async function loadMyNew() {
  if (!session || isTeacher()) { myNew = 0; myCallNew = 0; return; }
  try {
    const { data, error } = await db.from('recordings').select('reviewed_at').eq('student_id', session.user.id).neq('status', 'pending').order('reviewed_at', { ascending: false }).limit(50);
    if (error || !data) return;
    const latest = (data[0] && data[0].reviewed_at) || '';
    let since = null;
    try { since = localStorage.getItem(seenKey()); } catch (e) { /* ignore */ }
    if (!since) { try { localStorage.setItem(seenKey(), latest || new Date().toISOString()); } catch (e) { /* ignore */ } myNew = 0; }   // a browser that has never looked only remembers
    else myNew = data.filter((x) => x.reviewed_at && x.reviewed_at > since).length;
    try {   // a Gold student gets a red 1 on "My calls" when the teacher sets a new call time
      const sr = await db.from('subscriptions').select('plan,next_call').eq('student_id', session.user.id).maybeSingle();
      const nc = sr && sr.data && sr.data.plan === 'gold' && sr.data.next_call && new Date(sr.data.next_call) > new Date() ? sr.data.next_call : '';
      let seenC = '';
      try { seenC = localStorage.getItem(callKey()) || ''; } catch (e) { /* ignore */ }
      myCallNew = nc && nc !== seenC ? 1 : 0;
    } catch (e) { myCallNew = 0; }
    if (myNew !== _shownNew || myCallNew !== _shownCall) { _shownNew = myNew; _shownCall = myCallNew; renderHeader(); }
  } catch (e) { /* ignore */ }
}
let _shownNew = 0, _shownCall = 0;

/* live updates: the database tells the page when something changes, so badges update without a refresh */
let rtChan = null, rtUser = null, rtTimer = null;
function syncRealtime() {
  try {
    if (!session) { if (rtChan) { db.removeChannel(rtChan); rtChan = null; rtUser = null; } return; }
    if (rtChan && rtUser === session.user.id) return;
    if (rtChan) db.removeChannel(rtChan);
    const ping = () => { clearTimeout(rtTimer); rtTimer = setTimeout(() => loadTodo(), 600); };
    rtUser = session.user.id;
    rtChan = db.channel('live-badges');
    ['recordings', 'my_goals', 'payment_requests', 'subscriptions', 'call_slots'].forEach((tb) => { rtChan = rtChan.on('postgres_changes', { event: '*', schema: 'public', table: tb }, ping); });
    rtChan.subscribe();
  } catch (e) { /* the 60-second check below still works */ }
}
async function loadTodo() {
  syncRealtime();
  if (session && !isTeacher()) { await loadMyNew(); return; }
  if (!session || !isTeacher()) { todo = { rec: 0, pay: 0, goal: 0, call: 0, stu: 0 }; hideNewStudent(); return; }
  try {
    let seenB = '';
    try { seenB = localStorage.getItem(bookKey()) || ''; } catch (e) { /* ignore */ }
    const [r, p, g, c, st] = await Promise.all([
      db.from('recordings').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
      db.from('payment_requests').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
      db.from('my_goals').select('id', { count: 'exact', head: true }).eq('needs_range', true),
      db.from('call_slots').select('id', { count: 'exact', head: true }).not('student_id', 'is', null).gt('starts_at', new Date().toISOString()).gt('booked_at', seenB || '1970-01-01'),
      countNewStudents().catch(() => 0),
    ]);
    const n = { rec: r.count || 0, pay: p.count || 0, goal: g.count || 0, call: c.count || 0, stu: st };
    const changed = n.rec !== todo.rec || n.pay !== todo.pay || n.goal !== todo.goal || n.call !== todo.call || n.stu !== todo.stu;
    todo = n;
    document.title = (todoN() ? `(${todoN()}) ` : '') + document.title.replace(/^\(\d+\) /, '');
    if (changed) renderHeader();
  } catch (e) { /* ignore */ }
}

let subBusy = 0;   // while the plan is being loaded, the header waits so it never flashes the full menu
async function loadSub() {
  subBusy++;
  let nsub = null, nknown = false;
  try {
    if (session && !isTeacher()) {
      const { data, error } = await db.from('subscriptions').select('*').eq('student_id', session.user.id).maybeSingle();
      if (!error) { nknown = true; nsub = data; }   // on error (table missing) do not lock anyone
    }
  } finally { sub = nsub; subKnown = nknown; subBusy--; }
}

async function loadProfile() {
  profile = null;
  if (!session) return;
  const { data } = await db.from('profiles').select('*').eq('id', session.user.id).single();
  profile = data;
}

/* ---- family accounts: one parent login, one profile per child ---- */
let family = [], famBusy = false;
const FAM_KEY = 'fam_root';
const ss = {
  get: (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) { /* private mode */ } },
  del: (k) => { try { sessionStorage.removeItem(k); } catch (e) { /* private mode */ } },
};
const isChild = () => !!(profile && profile.parent_id);
async function loadFamily() {
  family = [];
  if (!session || isTeacher()) return;
  try {
    const { data, error } = await db.rpc('family_members');
    if (!error && Array.isArray(data)) family = data;
  } catch (e) { /* family accounts are not installed yet */ }
}
function famPlanTag(m) {
  const on = m.plan && m.paid_until && new Date(m.paid_until + 'T23:59:59') >= new Date();
  return on ? `<em class="plantag ${m.plan}">${t(m.plan)}</em>` : `<span class="muted small">${t('famNoPlan')}</span>`;
}
/* Switch to another student of the family. The parent's own session is kept on this device so they can come back. */
async function famSwitch(id, backToPicker) {
  const root = family.find((m) => m.is_root);
  const cur = session.user.id;
  if (id === cur && !backToPicker) { ss.set('fam_ok', '1'); location.assign('/'); return true; }
  famBusy = true;
  try {
    if (root && cur === root.id) {
      const { data } = await db.auth.getSession();
      if (data && data.session) localStorage.setItem(FAM_KEY, JSON.stringify({ id: root.id, a: data.session.access_token, r: data.session.refresh_token }));
    }
    if (root && id === root.id) {
      const sv = JSON.parse(localStorage.getItem(FAM_KEY) || 'null');
      if (!sv || sv.id !== root.id) throw new Error('parent session not saved');
      const { error } = await db.auth.setSession({ access_token: sv.a, refresh_token: sv.r });
      if (error) throw error;
    } else {
      const { data, error } = await db.rpc('family_switch', { target: id });
      const c = Array.isArray(data) ? data[0] : data;
      if (error || !c) throw error || new Error('no login');
      const r = await db.auth.signInWithPassword({ email: c.email, password: c.password });
      if (r.error) throw r.error;
    }
    if (backToPicker) ss.del('fam_ok'); else ss.set('fam_ok', '1');
    location.assign(backToPicker ? '/who' : '/');
    return true;
  } catch (e) {
    console.error(e);
    famBusy = false;
    const s = await db.auth.getSession();
    if (!(s && s.data && s.data.session)) setTimeout(() => location.assign('/login'), 1800);
    return false;
  }
}
/* Log out of everything: the current student and the saved parent session. */
async function fullSignOut() {
  let sv = null;
  try { sv = JSON.parse(localStorage.getItem(FAM_KEY) || 'null'); } catch (e) { /* nothing saved */ }
  famBusy = true;
  if (store.get('push_on')) await turnPushOff();   // the next person on this phone must not get these messages
  try { await db.auth.signOut({ scope: 'local' }); } catch (e) { /* already signed out */ }
  if (sv) {
    try { const r = await db.auth.setSession({ access_token: sv.a, refresh_token: sv.r }); if (!r.error) await db.auth.signOut({ scope: 'local' }); } catch (e) { /* expired anyway */ }
  }
  try { localStorage.removeItem(FAM_KEY); } catch (e) { /* ignore */ }
  ss.del('fam_ok');
}
const famAddHtml = () => `<form class="famadd" id="famform"><label for="famname">${t('famNameLbl')}</label>
  <div class="row"><input id="famname" maxlength="80" autocomplete="off" required><button class="primary" id="famgo">${t('famAddBtn')}</button></div>
  <p class="small muted">${t('famPrice')}</p><div id="fammsg" aria-live="polite"></div></form>`;
function wireFamAdd() {
  const f = $('#famform');
  if (!f) return;
  f.onsubmit = async (e) => {
    e.preventDefault();
    const nm = $('#famname').value.trim();
    if (!nm) return;
    const b = $('#famgo');
    b.disabled = true; b.textContent = t('famAdding');
    const { error } = await db.rpc('family_add_child', { child_name: nm });
    b.disabled = false; b.textContent = t('famAddBtn');
    if (error) { $('#fammsg').innerHTML = `<div class="msg err">${esc(/limit/i.test(error.message || '') ? t('famLimit') : t('famErr'))}</div>`; return; }
    ss.set('fam_ok', '1');
    await loadFamily();
    renderHeader();
    route(true);
  };
}
function famRowsHtml() {
  const cur = session.user.id;
  return `<div class="famlist">${family.map((m) => `<div class="famrow"><span class="avatar stav">${esc((m.full_name || '?').trim().charAt(0).toUpperCase())}</span>
    <div class="grow"><b>${esc(m.full_name || '\u2014')}</b>${m.is_root ? `<div class="muted small">${t('famMain')}</div>` : ''}<div>${famPlanTag(m)}</div></div>
    ${m.id === cur ? `<span class="badge">${t('famCurrent')}</span>` : `<button class="small" data-fam="${m.id}">${t('famOpen')}</button>`}</div>`).join('')}</div>`;
}
function wireFamRows() {
  $$('[data-fam]').forEach((b) => {
    b.onclick = async () => {
      $$('[data-fam], .whocard').forEach((x) => { x.disabled = true; });
      const ok = await famSwitch(b.dataset.fam);
      if (!ok) { const m = $('#fammsg') || $('#whomsg'); if (m) m.innerHTML = `<div class="msg err">${esc(t('famSwitchErr'))}</div>`; $$('[data-fam], .whocard').forEach((x) => { x.disabled = false; }); }
    };
  });
}
function viewWho() {
  if (!session || isTeacher()) { location.replace('/'); return; }
  $('#app').innerHTML = `<section class="whowrap"><div class="whobrand">${LOGO}</div><h1 class="center">${t('famTitle')}</h1><p class="muted center">${t('famSub')}</p>
    <div class="whogrid">${family.map((m) => `<button class="whocard card" data-fam="${m.id}"><span class="avatar big">${esc((m.full_name || '?').trim().charAt(0).toUpperCase())}</span>
      <b>${esc(m.full_name || '\u2014')}</b><span>${famPlanTag(m)}</span></button>`).join('')}</div>
    <div id="whomsg" aria-live="polite"></div>
    ${isChild() ? '' : `<div class="card"><h3>${t('famAdd')}</h3>${famAddHtml()}</div>`}
    <p class="center"><button class="whoout" id="whoout">${t('logout')}</button></p></section>`;
  wireFamRows();
  wireFamAdd();
  $('#whoout').onclick = async () => { await fullSignOut(); location.assign('/'); };
}

/* everything known about one student's memorization: approved recordings + what the teacher decided on calls */
let fixes = {};      // surah -> { ayah: { marks, ok, at } }  words marked on a call and not corrected yet (ok = the rest of the surah was good)
let myChecks = [];   // call results of this student, oldest first
function buildMemo(recs, revs, checks) {
  const M = { covered: {}, coveredAt: {}, coveredSpans: {}, revMap: {}, revCount: {}, fixes: {} };
  (revs || []).forEach((x) => { M.revMap[x.surah_number] = { status: x.status, at: new Date(x.updated_at).getTime(), level: x.level || 0 }; });
  const cover = (n, a, ts) => {
    (M.covered[n] = M.covered[n] || new Set()).add(a);
    M.coveredAt[n] = M.coveredAt[n] || {};
    if (!(M.coveredAt[n][a] > ts)) M.coveredAt[n][a] = ts;
  };
  const span = (n, a, b) => { (M.coveredSpans[n] = M.coveredSpans[n] || []).push([a, b]); };
  const revDays = {};   // surah -> distinct days with an approved revision recording
  (recs || []).forEach((r) => {
    const ts = new Date(r.reviewed_at || r.created_at).getTime();
    if (r.is_revision) (revDays[r.surah_number] = revDays[r.surah_number] || new Set()).add(new Date(ts).toDateString());
    span(r.surah_number, r.from_ayah, r.to_ayah);
    for (let a = r.from_ayah; a <= r.to_ayah; a++) cover(r.surah_number, a, ts);
  });
  Object.keys(revDays).forEach((n) => { M.revCount[n] = revDays[n].size; });
  sortChecks(checks).forEach((c) => {
    const n = c.surah_number, ts = new Date(c.created_at).getTime(), bad = {};
    (c.marks || []).forEach((m) => { (bad[m.a] = bad[m.a] || []).push(m); });
    if (c.result !== 'no') span(n, c.from_ayah, c.to_ayah);
    for (let a = c.from_ayah; a <= c.to_ayah; a++) {
      if (M.fixes[n]) delete M.fixes[n][a];
      if (bad[a]) (M.fixes[n] = M.fixes[n] || {})[a] = { marks: bad[a], ok: c.result === 'mistakes', at: ts };
      else if (c.result !== 'no') cover(n, a, ts);
    }
  });
  addCheckLevels(M.revMap, checks);
  (recs || []).forEach((r) => {   // a recording sent after the call and approved = corrected
    const f = M.fixes[r.surah_number], sent = new Date(r.created_at).getTime();
    if (f) for (let a = r.from_ayah; a <= r.to_ayah; a++) if (f[a] && sent > f[a].at) delete f[a];
  });
  Object.keys(M.fixes).forEach((n) => { if (!Object.keys(M.fixes[n]).length) delete M.fixes[n]; });
  return M;
}
const sortChecks = (l) => [...(l || [])].sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
/* call results move the revision timing: a surah the student already knew starts at the long gaps (21 and 30 days) */
function addCheckLevels(map, checks) {
  sortChecks(checks).forEach((c) => {
    const n = c.surah_number, ts = new Date(c.created_at).getTime();
    const x = map[n] = map[n] || { status: null, at: 0, level: 0 };
    const step = c.result === 'good' ? (c.is_first ? 2 : 1) : c.result === 'mistakes' ? (c.is_first ? 1 : 0) : (c.is_first ? 0 : -1);
    x.level = Math.max(-3, Math.min(3, x.level + step));
    if (c.result === 'no' && ts > x.at) { x.status = 'again'; x.at = ts; }
  });
}
const fixAyahs = (n, f = fixes) => Object.keys(f[n] || {}).map(Number).sort((a, b) => a - b);
const fixMarks = (n, f = fixes) => fixAyahs(n, f).flatMap((a) => f[n][a].marks);
function fixLink(n) {   // opens the recorder on the first group of marked ayahs
  const l = fixAyahs(n); let b = l[0];
  while (l.includes(b + 1)) b++;
  return `/surah/${n}?from=${l[0]}&to=${b}`;
}

async function loadCovered() {
  covered = {}; coveredAt = {}; coveredSpans = {}; revMap = {}; revCount = {}; fixes = {}; myChecks = []; redCache = null;
  if (!session) return;
  const id = session.user.id, rw = riwaya;
  const getRevs = async () => {   // the table is optional until add-revision.sql is run
    try {
      let rv = await db.from('surah_revisions').select('surah_number,status,updated_at,level').eq('student_id', id);
      if (rv.error) rv = await db.from('surah_revisions').select('surah_number,status,updated_at').eq('student_id', id);
      return rv.data || [];
    } catch (e) { return []; }
  };
  const getChecks = async () => {   // the table is optional until add-call-checks.sql is run
    try { const ck = await db.from('call_checks').select('*').eq('student_id', id).eq('riwaya', rw); return ck.error ? [] : sortChecks(ck.data); } catch (e) { return []; }
  };
  const getRecs = async () => {
    const base = (cols) => db.from('recordings').select(cols).eq('student_id', id).eq('status', 'approved');
    const C1 = 'surah_number,from_ayah,to_ayah,reviewed_at,created_at', C2 = C1 + ',is_revision';
    let { data, error } = await base(C2).eq('riwaya', rw);
    if (error) ({ data, error } = await base(C1).eq('riwaya', rw));   // before add-revision.sql
    if (error && rw === 'hafs') ({ data } = await base(C1));   // before the database has the riwaya column
    return data;
  };
  const [revs, checks, data] = await Promise.all([getRevs(), getChecks(), getRecs()]);
  myChecks = checks;
  ({ covered, coveredAt, coveredSpans, revMap, revCount, fixes } = buildMemo(data, revs, myChecks));
  redCache = null;
}

/* freshness: how long ago was the OLDEST approved ayah of this surah last approved? */
const DAY = 86400000;
// Display order: Al-Fatiha first, then An-Nas back to Al-Baqara (easiest to hardest for memorizing)
// where each Juz' and each Hizb begins: [surah, ayah] (Hafs numbering)
const JUZ_START = [[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
const HIZB_START = [[1,1],[2,75],[2,142],[2,203],[2,253],[3,15],[3,93],[3,171],[4,24],[4,88],[4,148],[5,27],[5,82],[6,36],[6,111],[7,1],[7,88],[7,171],[8,41],[9,34],[9,93],[10,26],[11,6],[11,84],[12,53],[13,19],[15,1],[16,51],[17,1],[17,99],[18,75],[20,1],[21,1],[22,1],[23,1],[24,21],[25,21],[26,111],[27,56],[28,51],[29,46],[31,22],[33,31],[34,24],[36,28],[37,145],[39,32],[40,41],[41,47],[43,24],[46,1],[48,18],[51,31],[55,1],[58,1],[62,1],[67,1],[72,1],[78,1],[87,1]];
const juzOf = (sn, an) => { let j = 1; JUZ_START.forEach((x, i) => { if (x[0] < sn || (x[0] === sn && x[1] <= an)) j = i + 1; }); return j; };
const orderedSurahs = () => [surahs[0], ...surahs.slice(1).reverse()];
const stageOf = (count, level) => Math.max(0, Math.min(CONFIG.STAGES.length - 1, (count || 0) + (level || 0)));   // good revisions so far, minus the times the teacher sent it back
function rawFreshness(n, M = { coveredAt, revMap, revCount }) {   // M: another student's data (call session)
  const m = M.coveredAt[n];
  if (!m) return { state: 'none', days: 0, due: [] };
  const now = Date.now();
  const rv = M.revMap[n];
  const [gold, red] = CONFIG.STAGES[stageOf(M.revCount[n], rv && rv.level)];
  const ayahs = Object.keys(m).map(Number);
  const newest = Math.max(...ayahs.map((a) => m[a]));
  if (rv && rv.status === 'again' && rv.at > newest) {   // the teacher said: revise again, until a newer approved recording arrives
    return { state: 'due', days: Math.floor((now - newest) / DAY), due: ayahs.sort((x, y) => x - y), again: true };
  }
  const at = (a) => (rv && rv.status === 'ok' ? Math.max(m[a], rv.at) : m[a]);   // "revised" with the teacher counts like a fresh approval
  const days = (a) => Math.floor((now - at(a)) / DAY);
  const oldest = Math.max(...ayahs.map(days));
  const due = ayahs.filter((a) => days(a) >= gold).sort((x, y) => x - y);
  const state = oldest >= red ? 'due' : oldest >= gold ? 'aging' : 'fresh';
  return { state, days: oldest, due };
}
// a student sees at most MAX_RED red surahs: the ones waiting longest (or sent back by the teacher); the rest stay gold
function redSet() {
  if (redCache) return redCache;
  const all = Object.keys(covered).map(Number).map((n) => [n, rawFreshness(n)]).filter((x) => x[1].state === 'due')
    .sort((a, b) => (b[1].again ? 1 : 0) - (a[1].again ? 1 : 0) || b[1].days - a[1].days);
  redCache = new Set(all.slice(0, CONFIG.MAX_RED).map((x) => x[0]));
  return redCache;
}
function freshness(n) {
  const f = rawFreshness(n);
  return f.state === 'due' && !redSet().has(n) ? { ...f, state: 'aging' } : f;
}
function dueSurahs() {
  return Object.keys(covered).map(Number).filter((n) => freshness(n).state === 'due');
}

/* ---------------- small motion helpers ---------------- */
// 1. celebration when a step turns green
function checkCelebrate() {
  if (!session || isTeacher()) return;
  const all = CONFIG.GOALS.flatMap((g) => goalSteps(g)).concat(goalSteps({ steps: myGoals.map((g) => g.it) }));
  const key = 'done_' + session.user.id;
  let seen = null;
  try { seen = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { seen = null; }
  const id = (x) => `${x.s}:${x.a}-${x.b}`;
  const done = all.filter((x) => x.state === 'done');
  const fresh = seen ? done.filter((x) => !seen.includes(id(x))) : [];   // a browser that never looked before only remembers what is done
  try { localStorage.setItem(key, JSON.stringify(done.map(id))); } catch (e) { /* ignore */ }
  if (!fresh.length) return;
  const msg = fresh.length === 1 ? t('celebOne').replace('{name}', stepName(fresh[0])) : t('celebMany').replace('{n}', fresh.length);
  const stars = Array.from({ length: 26 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${((i * 53) % 90) / 100}s;animation-duration:${2.2 + (i % 5) * .35}s">\u2726</i>`).join('');
  const el = document.createElement('div');
  el.className = 'celeb';
  el.setAttribute('role', 'dialog');
  el.innerHTML = `<div class="stars" aria-hidden="true">${stars}</div><div class="celeb-card"><div class="celeb-badge">${ICONS.check}</div><h2>${t('celebTitle')}</h2><p>${esc(msg)}</p><button class="primary">${t('celebClose')}</button></div>`;
  const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 300); };
  el.onclick = (e) => { if (e.target === el || e.target.closest('button')) close(); };
  document.body.appendChild(el);
  setTimeout(close, 7000);
}

// 2. live bars while recording
let lvCtx = null, lvRaf = 0;
function startLevels(stream) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    const box = $('#levels');
    if (!AC || !box) return;
    lvCtx = new AC();
    const an = lvCtx.createAnalyser();
    an.fftSize = 128;
    lvCtx.createMediaStreamSource(stream).connect(an);
    const data = new Uint8Array(an.frequencyBinCount);
    const bars = $$('#levels i');
    box.classList.add('on');
    const tick = () => {
      an.getByteFrequencyData(data);
      bars.forEach((b, i) => { b.style.transform = `scaleY(${(0.12 + (data[Math.min(data.length - 1, 2 + i)] / 255) * 0.95).toFixed(2)})`; });
      lvRaf = requestAnimationFrame(tick);
    };
    tick();
  } catch (e) { /* the bars are only a nicety */ }
}
function stopLevels() {
  cancelAnimationFrame(lvRaf);
  if (lvCtx) { try { lvCtx.close(); } catch (e) { /* ignore */ } lvCtx = null; }
  const box = $('#levels');
  if (box) { box.classList.remove('on'); $$('#levels i').forEach((b) => { b.style.transform = ''; }); }
}

// 5. numbers count up
function runCounts() {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  $$('[data-count]').forEach((el) => {
    const to = parseFloat(el.dataset.count), dec = parseInt(el.dataset.dec || '0', 10), suf = el.dataset.suf || '';
    const t0 = performance.now(), dur = 1000;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (to * e).toFixed(dec) + suf;
      if (k < 1) requestAnimationFrame(step);
    };
    el.textContent = (0).toFixed(dec) + suf;
    requestAnimationFrame(step);
  });
}

// 6. placeholder shapes while a page loads
const SKELETON = '<div class="skel" aria-hidden="true"><i class="sk sk-h"></i><i class="sk sk-l"></i><i class="sk sk-l short"></i><div class="skgrid"><i class="sk sk-c"></i><i class="sk sk-c"></i><i class="sk sk-c"></i></div></div>';

/* ---------------- personal goals (a student's own surahs) ---------------- */
let myWait = [];    // surahs the student chose, waiting for the teacher to pick the ayahs: [{ id, n }]
let myGoals = [];   // [{ id, it: [surah, fromAyah, toAyah] }]; saved in the database, or in this browser when the table is missing
const myGoalsKey = () => 'mygoals_' + (session ? session.user.id : '');
async function loadMyGoals() {
  myGoals = []; myWait = [];
  if (!session || isTeacher()) return;
  try {
    let r = await db.from('my_goals').select('id,surah_number,from_ayah,to_ayah,needs_range').order('created_at');
    if (r.error) r = await db.from('my_goals').select('id,surah_number,from_ayah,to_ayah').order('created_at');
    const { data, error } = r;
    if (error) throw error;
    (data || []).forEach((x) => {
      if (x.needs_range) myWait.push({ id: x.id, n: x.surah_number });
      else myGoals.push({ id: x.id, it: [x.surah_number, x.from_ayah || 1, x.to_ayah || undefined] });
    });
  } catch (e) {
    try { myGoals = JSON.parse(localStorage.getItem(myGoalsKey()) || '[]'); } catch (e2) { myGoals = []; }
  }
}
const saveLocalGoals = () => { try { localStorage.setItem(myGoalsKey(), JSON.stringify(myGoals.filter((g) => String(g.id).startsWith('l')))); } catch (e) { /* ignore */ } };
async function addMyGoal(surah, a, b) {
  const { data, error } = await db.from('my_goals').insert({ student_id: session.user.id, surah_number: surah, from_ayah: a || null, to_ayah: b || null }).select('id').single();
  if (error || !data) {
    myGoals.push({ id: 'l' + Date.now(), it: [surah, a || 1, b || undefined] });
    saveLocalGoals();
  } else myGoals.push({ id: data.id, it: [surah, a || 1, b || undefined] });
}
/* the student only picks the surah; the teacher chooses the ayahs */
async function askGoal(surah) {   // true = the request is with the teacher
  const { error } = await db.from('my_goals').insert({ student_id: session.user.id, surah_number: surah, needs_range: true });
  if (error) console.error(error);
  return !error || /already waiting/.test(error.message || '');
}
async function removeMyGoal(id) {
  if (!String(id).startsWith('l')) await db.from('my_goals').delete().eq('id', id);
  myGoals = myGoals.filter((g) => g.id !== id);
  myWait = myWait.filter((g) => g.id !== id);
  saveLocalGoals();
}

/* ---------------- goals ---------------- */
function goalSteps(g) {
  const out = g.steps.map((it) => {
    const s = it[0], n = ayahCount(s), a = it[1] || 1, b = Math.min(it[2] || n, n);
    if (a > n) return null;
    const whole = a === 1 && b === n;
    const fx = fixAyahs(s).filter((x) => x >= a && x <= b && fixes[s][x].ok);   // marked on a call: still to fix, but it does not block the path
    const have = new Set([...(covered[s] || []), ...fx]);
    const got = [...have].filter((x) => x >= a && x <= b).length;
    const total = b - a + 1;
    const missing = (() => { for (let x = a; x <= b; x++) if (!have.has(x)) return x; return a; })();
    return { s, a, b, whole, got, total, missing, skipFinal: it[3] === 'x', grp: it[4] || null, fix: fx.length, state: got >= total ? 'done' : got ? 'prog' : 'new' };
  }).filter(Boolean);
  if (!g.id) return mergeGroups(out);   // the student's own goals do not get this
  // A surah split into several steps ends with one "whole surah" step, so the parts are joined into one recitation
  const bySurah = {};
  out.forEach((x, i) => { (bySurah[x.s] = bySurah[x.s] || []).push(i); });
  const res = [];
  out.forEach((x, i) => {
    res.push(x);
    const idx = bySurah[x.s];
    if (idx.length < 2 || idx[idx.length - 1] !== i || idx.some((k) => out[k].skipFinal)) return;
    const n = ayahCount(x.s);
    const parts = new Set(); idx.forEach((k) => { for (let v = out[k].a; v <= out[k].b; v++) parts.add(v); });
    if (parts.size < n) return;   // only a piece of the surah is in this stage, so no "whole surah" step
    const full = (coveredSpans[x.s] || []).some((p) => p[0] <= 1 && p[1] >= n);
    const partsDone = idx.every((k) => out[k].state === 'done');
    res.push({ s: x.s, a: 1, b: n, whole: true, final: true, got: full ? 1 : 0, total: 1, missing: 1, state: full ? 'done' : partsDone ? 'prog' : 'new' });
  });
  return mergeGroups(res);
}
// steps the teacher marked "same step as above" become one tile; the tile points at the first part that is not done yet
function mergeGroups(list) {
  const res = [];
  list.forEach((x) => {
    const p = res[res.length - 1];
    if (x.grp && p && p.grp === x.grp) p.parts.push(x); else res.push(x.grp ? { ...x, parts: [x] } : x);
  });
  return res.map((x) => {
    if (!x.parts || x.parts.length < 2) { if (x.parts) { const y = { ...x }; delete y.parts; return y; } return x; }
    const cur = x.parts.find((q) => q.state !== 'done') || x.parts[0];
    const got = x.parts.reduce((m, q) => m + q.got, 0), total = x.parts.reduce((m, q) => m + q.total, 0);
    const all = x.parts.every((q) => q.state === 'done'), any = x.parts.some((q) => q.state !== 'new');
    return { s: cur.s, a: cur.a, b: cur.b, whole: cur.whole, missing: cur.missing, skipFinal: true, grp: x.grp, parts: x.parts, fix: x.parts.reduce((m, q) => m + (q.fix || 0), 0), got, total, state: all ? 'done' : any ? 'prog' : 'new' };
  });
}
const stepTitle = (st) => (st.parts ? st.parts.map((q) => surahName(q.s)).join(' + ') : surahName(st.s));
const stepSub = (st) => st.parts
  ? `<small>${esc(t('grpProgress').replace('{a}', st.parts.filter((q) => q.state === 'done').length).replace('{b}', st.parts.length))}</small>`
  : st.final ? `<small>${esc(t('finalStep'))}</small>` : st.whole ? '' : `<small>${esc(t('partAyahs').replace('{a}', st.a).replace('{b}', st.b))}</small>`;
function goalsState() {
  const list = CONFIG.GOALS.map((g) => {
    const steps = goalSteps(g);
    return { g, steps, done: steps.filter((x) => x.state === 'done').length,
      got: steps.reduce((m, x) => m + x.got, 0), total: steps.reduce((m, x) => m + x.total, 0) };
  });
  const cur = list.findIndex((x) => x.done < x.steps.length);
  return { list, cur };   // cur is -1 when every goal is complete
}
const stepName = (st) => {
  if (st.parts) return stepTitle(st);
  const nm = surahName(st.s);
  return st.final ? `${nm} (${t('finalStep')})` : st.whole ? nm : `${nm} (${st.a}\u2013${st.b})`;
};
const stepLink = (st) => `/surah/${st.s}${st.whole && st.state === 'new' && !st.final ? '' : `?from=${st.missing}&to=${st.b}`}`;

/* ---------------- audio playback (recitation) ---------------- */
const player = { audio: null, token: 0, cur: null };

// keeps every play button in step with what is happening: playing, paused or stopped
function syncPlayUI() {
  const au = player.audio;
  $$('[data-play]').forEach((b) => { b.textContent = au && !au.paused && +b.dataset.play === player.cur ? '\u23f8' : t('play'); });
  const pa = $('#playall');
  if (pa) pa.textContent = !au ? t('playAll') : au.paused ? t('resumeAll') : t('pauseAll');
}
function togglePause() {
  const au = player.audio;
  if (!au) return;
  if (au.paused) au.play().catch(() => {}); else au.pause();
  syncPlayUI();
}
const recitersFor = () => CONFIG.RECITERS.filter((r) => !!r.warsh === (riwaya === 'warsh'));
const currentReciter = () => {
  const list = recitersFor();
  const id = store.get('reciter_' + riwaya);
  return list.find((r) => r.id === id) || list[0];
};
const ayahUrl = (s, a) => `https://everyayah.com/data/${currentReciter().folder}/${pad3(s)}${pad3(a)}.mp3`;

function stopPlayback() {
  player.token++;
  if (player.audio) { player.audio.pause(); player.audio = null; }
  $$('.ayah.playing, .basmala.playing').forEach((e) => e.classList.remove('playing'));
  player.cur = null;
  syncPlayUI();
}

const preloaded = {};   // url -> Audio that is already downloading, so the next ayah starts with no gap

// everyayah's Warsh Fatiha counts the basmalah as its own file (1), so every ayah is one file later,
// and the last two ayahs on screen (6 and 7) are recited together in the final file (7).
const fatihaWarsh = (s) => s === 1 && riwaya === 'warsh';
const audioFile = (s, a) => (fatihaWarsh(s) ? Math.min(a + 1, 7) : a);

function preload(s, a, total) {
  if (a > total) return;
  const url = ayahUrl(s, audioFile(s, a));
  if (preloaded[url]) return;
  const au = new Audio(url);
  au.preload = 'auto';
  au.load();
  preloaded[url] = au;
}

// a = 0 means the basmalah (only in the Warsh Fatiha, where it is a separate recording)
function playAyah(s, a, onEnd, total) {
  stopPlayback();
  const my = player.token;
  const fw = fatihaWarsh(s);
  const row = a === 0 ? document.querySelector('.basmala') : document.getElementById('ayah-' + a);
  const next = fw && a === 6 ? document.getElementById('ayah-7') : null;      // ayahs 6 and 7 share one recording
  const share = next && row ? row.textContent.length / (row.textContent.length + next.textContent.length) : 0;
  const mark = (el) => { if (el) { el.classList.add('playing'); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } };
  mark(row);
  const url = ayahUrl(s, a === 0 ? 1 : audioFile(s, a));
  const au = preloaded[url] || new Audio(url);
  delete preloaded[url];
  au.currentTime = 0;
  player.cur = a;
  if (fw && a === 7) {              // jump to where ayah 7 begins inside the shared recording
    const seek = () => { if (au.duration) au.currentTime = au.duration * (document.getElementById('ayah-6').textContent.length / (document.getElementById('ayah-6').textContent.length + row.textContent.length)); };
    if (au.readyState >= 1) seek(); else au.addEventListener('loadedmetadata', seek, { once: true });
  }
  let moved = false;
  au.ontimeupdate = () => {
    if (next && !moved && au.duration && au.currentTime / au.duration >= share) { moved = true; row.classList.remove('playing'); mark(next); }
  };
  player.audio = au;
  au.onended = () => { if (player.token !== my) return; $$('.ayah.playing, .basmala.playing').forEach((e) => e.classList.remove('playing')); if (onEnd) onEnd(); else stopPlayback(); };
  au.onerror = () => {
    $$('.ayah.playing, .basmala.playing').forEach((e) => e.classList.remove('playing'));
    if (player.token === my) { const m = $('#playmsg'); if (m) m.textContent = t('reciterError'); }
  };
  au.play().catch(() => {});
  syncPlayUI();
  if (total) { preload(s, a + 1, total); preload(s, a + 2, total); }   // get the next two ayahs ready while this one plays
}

function playFrom(s, a, total) {
  const fw = fatihaWarsh(s);
  const go = (cur) => playAyah(s, cur, () => {
    const nx = cur === 0 ? 1 : (fw && cur === 6 ? 8 : cur + 1);      // after ayah 6 the shared recording has already covered ayah 7
    if (nx <= total) go(nx);
    else stopPlayback();
  }, total);
  go(fw && a === 1 ? 0 : a);
}

/* ---------------- header / routing ---------------- */
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = CONFIG.APP_NAME[lang].replace(/[\u064B-\u065F\u0670]/g, '');
  $('#foot').innerHTML = `
    <div class="foot">
      <div class="foot-brand">
        <a class="brand" href="/">${LOGO}${LOGONAME}</a>
        <p>${t('footTagline')}</p>
      </div>
      <div><p class="fh">${t('footExplore')}</p>
        <a href="/how-it-works">${t('navHow')}</a>
        ${session ? `<a href="/surahs">${t('surahs')}</a>` : ''}
        <a href="/plans">${t('navPlans')}</a>
        <a href="/questions">${t('faqTitle')}</a></div>
      <div><p class="fh">${t('footAbout')}</p>
        <a href="/terms">${t('terms')}</a>
        <a href="/privacy">${t('privacy')}</a>
        <a href="/contact">${t('footContact')}</a>
        <a href="/credits">${t('creditsLink')}</a>
        ${CONFIG.INSTAGRAM ? `<a href="${esc(CONFIG.INSTAGRAM)}" target="_blank" rel="noopener" class="instafoot">${instaLabel('Instagram')}</a>` : ''}</div>
    </div>
    <div class="footband" aria-hidden="true"></div>`;
  $$('#foot [data-scroll]').forEach((a) => {
    a.onclick = (e) => { if (path() === '/') { e.preventDefault(); scrollToId(a.dataset.scroll); } };
  });
}

/* logo: two overlapping squares (an eight-pointed star) around a check mark */
const ICON_MOON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
const ICON_SUN = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
const CHECK_CIRCLE = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M7 12.5l3.2 3.2L17 8.8" stroke="#0a3529" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const currentTheme = () => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

function toggleTheme() {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  store.set('theme', next);
  renderHeader();
}

const path = () => (location.pathname.replace(/\/+$/, '') || '/');   // the page address, e.g. /surah/36

const scrollToId = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
const svgi = (d) => `<svg class="ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  leaf: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15"/><path d="M5 19c3-4 6-7 10-9"/></svg>',
  flame: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1 3.5-1 5-2.500 7C8.300 10.600 8 12 8.500 13.500 7 12.800 6.300 11.500 6.300 10 4.500 12 4 14 4 15.500 4 19 7.600 22 12 22s8-3 8-6.500c0-4-3-6-4-9-1 1.500-1.800 2.200-3 2.500C13.500 7 13.500 4 12 2z"/></svg>',
  clock: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>',
  pen: svgi('<path d="M4 20l4-1 11-11a2.1 2.1 0 00-3-3L5 16l-1 4z"/><path d="M14 7l3 3"/>'),
  bulb: svgi('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/>'),
  sprout: svgi('<path d="M12 21v-9"/><path d="M12 12C12 8 9.500 6 5 6c0 4 2.500 6 7 6z"/><path d="M12 14c0-3 2-5 6-5 0 3-2 5-6 5z"/>'),
  star: svgi('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),
  money: svgi('<circle cx="12" cy="12" r="9"/><path d="M14.8 9.3c-.4-1-1.5-1.7-2.8-1.7-1.6 0-2.8.9-2.8 2.1 0 3 5.8 1.4 5.8 4.4 0 1.2-1.2 2.1-2.9 2.1-1.4 0-2.5-.7-2.9-1.7M12 5.8v1.8M12 16.4v1.8"/>'),
  shield: svgi('<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'),
  mail: svgi('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>'),
  headset: svgi('<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>'),
  apps: svgi('<circle cx="6" cy="6" r="1.4"/><circle cx="12" cy="6" r="1.4"/><circle cx="18" cy="6" r="1.4"/><circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/><circle cx="6" cy="18" r="1.4"/><circle cx="12" cy="18" r="1.4"/><circle cx="18" cy="18" r="1.4"/>'),
  flag: svgi('<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>'),
  home: svgi('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
  book: svgi('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5V5.5"/><path d="M9 8h7M9 12h5"/>'),
  grid: svgi('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
  wave: svgi('<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2"/>'),
  check: svgi('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>'),
  list: svgi('<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>'),
  help: svgi('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7"/><circle cx="12" cy="17" r=".6"/>'),
  headphones: svgi('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>'),
  mic: svgi('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>'),
  search: svgi('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
  menu: svgi('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: svgi('<path d="M6 6l12 12M18 6L6 18"/>'),
  lock: svgi('<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>'),
};

const PEN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>';
const ICON_SHARE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.7l7.4-4.3M8.3 13.3l7.4 4.3"/></svg>';
let pillTop = null;
const pillWatch = window.ResizeObserver ? new ResizeObserver(() => {
  const pill = $('#side .navpill'), a = $('#side nav a.active');
  if (!pill || !a || (Math.abs(a.offsetTop - pillTop) < 1 && pill.style.height === a.offsetHeight + 'px')) return;
  pillTop = a.offsetTop;
  pill.style.transition = 'none'; pill.style.height = a.offsetHeight + 'px'; pill.style.transform = `translateY(${pillTop}px)`;
  void pill.offsetWidth; pill.style.transition = '';
}) : null;
function movePill() {   // the gold highlight slides from the old menu item to the new one
  const pill = $('#side .navpill'), a = $('#side nav a.active');
  if (!pill) return;
  if (pillWatch) { pillWatch.disconnect(); $$('#side nav, #side nav a').forEach((x) => pillWatch.observe(x)); }
  if (!a) { pill.style.opacity = 0; return; }
  pill.style.height = a.offsetHeight + 'px';
  if (pillTop !== null) { pill.style.transition = 'none'; pill.style.transform = `translateY(${pillTop}px)`; void pill.offsetWidth; pill.style.transition = ''; }
  pill.style.opacity = 1;
  pill.style.transform = `translateY(${a.offsetTop}px)`;
  pillTop = a.offsetTop;
}

function markNav() {   // highlight the menu link of the page you are on
  const here = path().startsWith('/surah/') ? '/surahs' : path().startsWith('/goals') ? '/goals' : path().startsWith('/session/') ? '/students' : path() === '/known' ? '/goals' : path();
  document.body.classList.toggle('onauth', here === '/login' || here === '/signup');   // the page already has its own form, so the header buttons are hidden
  document.body.classList.toggle('onwho', here === '/who');   // the student picker is a screen of its own: no menu, only the choice
  document.body.classList.toggle('nosearch', !(here === '/' || here === '/surahs'));   // the search bar belongs to the home page and the surahs only
  $$('#side nav a, #tabbar a').forEach((a) => a.classList.toggle('active', !a.dataset.scroll && a.getAttribute('href') === here));
  document.body.classList.toggle('nohelp', ['/known', '/map', '/payments'].includes(path()) || path().startsWith('/session/'));
  movePill();
}

const closeNav = () => document.body.classList.remove('navopen');

/* logo: an eight-pointed star (the hizb marker of the mushaf) around a brain */
/* the logo: an open book that is also a check mark, with a voice wave and a hilal. Each copy gets its own colour ids, so a hidden copy cannot break a visible one */
let logoNo = 0;
const LOGO = { toString: () => `<svg class="logo nlogo" width="44" height="44" viewBox="7 3 87 87" fill="none" aria-hidden="true">${'<defs><linearGradient id="ID-a" x1="1" y1="0" x2="0" y2="0"><stop stop-color="#c98f2b"/><stop offset=".55" stop-color="#ecc05e"/><stop offset="1" stop-color="#f4d27e"/></linearGradient><linearGradient id="ID-b"><stop class="p1" stop-color="#dfe9d8"/><stop class="p2" offset=".3" stop-color="#fffaf0"/><stop class="p3" offset="1" stop-color="#fff"/></linearGradient></defs><g class="lm" transform="translate(29 18.5) rotate(-28)"><path fill="#f4d27e" d="M4.28 -8.46A9.5 9.5 0 1 0 4.28 8.46A8.84 8.84 0 0 1 4.28 -8.46Z"/></g><path class="lb1" d="M40 60C47 37 61 18 82 5.5L86 22L40 74Z" fill="#35b884"/><path class="lb2" d="M40 60C34 47 27 39.5 16 35.5L13 50L40 74Z" fill="#a8741d"/><path class="lp2" d="M40 60C33 50 23 44 10 42V68C23 70 33 76 40 88Z" fill="url(#ID-a)"/><path class="lp1" d="M40 60C50 40 67 23 91 13V40C68 49 51 65 40 88Z" fill="url(#ID-b)"/><g class="lw" stroke="#138a5e" stroke-width="3" stroke-linecap="round"><path d="M50.9 54.2v5"/><path d="M55.8 46.0v10"/><path d="M61.3 38.1v15"/><path d="M66.7 36.8v8.5"/><path d="M71.9 28.7v17"/><path d="M77.4 28.1v11"/><path d="M83.0 27.5v6"/></g>'.replace(/ID-/g, `lg${++logoNo}-`)}</svg>` };
const LOGONAME = '<span class="lname" dir="ltr"><svg viewBox="4.0 -120.7 148.0 122.8" role="img" aria-label="\u062d\u0641\u0627\u0638"><path fill="currentColor" d="M47.3 -54.4Q46.9 -54.4 46.5 -54.5Q46 -54.5 45.5 -54.6Q41.5 -55.7 39.5 -58Q37.6 -60.2 37.6 -62.3Q37.6 -64.1 38.5 -65.5Q39.5 -67 40.2 -67.9L43.9 -72.7H44.4Q45.9 -70.1 48 -68.5Q50.1 -66.9 53.4 -66.2Q55.2 -65.9 55.2 -64.7Q55.2 -64 54.4 -62.9L49.4 -55.6Q48.9 -54.9 48.5 -54.6Q48 -54.4 47.3 -54.4ZM30.1 -0.5Q25.5 0.8 19.5 1Q13.5 1.2 5.3 0.7L5 -1.4Q11.5 -3.3 18 -5.7Q19.6 -9.5 21.1 -12.4Q22.6 -15.4 24.4 -19.2Q24.5 -21.8 24.6 -24.9Q24.6 -28 24.6 -31.5V-50.3Q24.6 -54.8 25 -58.1Q25.4 -61.3 26.6 -64.4Q27.8 -67.4 30.1 -71.2L31.7 -70.7Q31.6 -68.1 31.5 -64.7Q31.4 -61.2 31.3 -57L31.1 -39.6Q31.1 -36.5 30.7 -33.4Q30.2 -30.3 29.6 -27.5Q32.7 -32.4 37.2 -36Q41.6 -39.6 46.2 -39.6Q48.9 -39.6 51.3 -37.5Q53.7 -35.4 53.7 -31.3Q53.7 -23.1 45.9 -12.7Q42.2 -7.8 38.5 -4.9Q34.7 -1.9 30.1 -0.5ZM42.6 -30Q38.6 -30 32.7 -24.2Q26.8 -18.5 21.5 -7.1Q27.6 -9.5 33.1 -12.2Q38.6 -15 42.9 -17.9Q47.2 -20.7 49.5 -23.5Q49.3 -26.3 48.1 -27.7Q46.9 -29.1 45.4 -29.6Q43.9 -30 42.6 -30ZM76.3 0H76.1Q71.8 0 69.4 -3.8Q67 -7.5 66.2 -14.6Q65.6 -19.9 65.7 -26.4Q65.7 -32.9 66 -40.1Q66.3 -45.9 66.5 -49.3Q66.6 -52.7 66.9 -55Q67.2 -57.2 67.9 -59.5L71.3 -71L73 -70.7L71.9 -31Q71.8 -25.9 72.2 -22Q72.7 -18 74.7 -15.8Q76.6 -13.5 80.8 -13.5H81Q81.3 -11.5 80.8 -8.8Q80.3 -6 79.2 -3.5Q78.1 -1.1 76.3 0ZM87.7 -85.8Q85.5 -85.8 84.5 -87.5Q83.4 -89.2 83.4 -91.7Q83.4 -94.8 84.4 -97.6Q85.4 -100.4 86.1 -101.9L88.2 -101.1Q87.5 -99.4 87.1 -98Q86.6 -96.6 86.6 -95.3Q86.6 -93 88.7 -92.5Q90.7 -92.1 92.5 -93.6L91.7 -100.2L93.1 -102.7H95L94.6 -93.9Q95.7 -92.9 97.2 -93.1Q98.8 -93.3 99.7 -94.3L98.7 -100.7L100.4 -104.7H101.7Q102 -102.6 102.2 -100.7Q102.5 -98.7 102.5 -97.3Q102.5 -92.4 100.5 -89.7Q98.4 -86.9 96.1 -86.9Q93.9 -86.9 92.7 -88.7Q91.9 -87.7 90.7 -86.8Q89.4 -85.8 87.7 -85.8ZM80.2 -103 79.4 -103.9Q80.8 -106.5 82 -108Q83.1 -109.4 85.9 -110.7L105 -119.7L105.8 -118.8L104.6 -116.5Q103.3 -114 102.1 -112.8Q100.9 -111.7 98.6 -110.7ZM94.6 -56.9Q94.2 -56.9 93.8 -57Q93.3 -57 92.8 -57.1Q88.8 -58.2 86.9 -60.5Q84.9 -62.7 84.9 -64.8Q84.9 -66.6 85.9 -68Q86.8 -69.5 87.5 -70.4L91.2 -75.2H91.7Q93.2 -72.6 95.3 -71Q97.4 -69.4 100.7 -68.7Q102.5 -68.4 102.5 -67.2Q102.5 -66.5 101.7 -65.4L96.7 -58.1Q96.2 -57.4 95.8 -57.1Q95.3 -56.9 94.6 -56.9ZM76.3 0Q76.5 -1.9 77.3 -4.7Q78.1 -7.5 79.2 -10Q80.2 -12.5 81 -13.5H81.2Q83 -13.5 84.8 -13.8Q83.3 -15.2 82.7 -16.8Q82.1 -18.4 82.1 -20.3Q82.1 -22.9 83.6 -26.5Q85.1 -30.1 87.6 -33.5Q90.1 -37 93 -39.4Q96 -41.7 99 -41.7Q102.9 -41.7 104.7 -39.5Q106.4 -37.2 106.5 -33.7Q106.6 -31.2 105.8 -28.2Q104.9 -25.3 103.3 -22.5Q101.5 -19.3 98.9 -16.7Q93.1 -8.3 87 -4.2Q80.9 0 76.5 0ZM86.5 -25.2Q86.8 -23.4 88.8 -21.1Q90.9 -18.8 95.4 -18.3Q97.3 -19.5 98.9 -21.1Q100.5 -22.7 101.2 -24.1Q101.2 -25.2 100.8 -26.8Q100.3 -28.4 99.2 -29.7Q98 -31 95.8 -31.1Q93.4 -31.3 90.6 -29.8Q87.7 -28.3 86.5 -25.2ZM110.7 -57.8 109.7 -60.6Q114.8 -62.8 118.8 -65.2Q122.7 -67.5 125.7 -70.5Q123.7 -71.1 122.8 -72.4Q121.8 -73.7 121.8 -75.3Q121.8 -76.9 123.1 -79Q124.4 -81.1 126.4 -82.7Q128.3 -84.3 130.1 -84.3Q131.5 -84.3 132.7 -83.2Q133.9 -82.1 133.9 -79.3Q133.9 -73.3 128.8 -67.9Q124.8 -63.9 120.2 -61.6Q115.5 -59.2 110.7 -57.8ZM129.6 -74.4Q130.2 -76.1 129.8 -77.7Q129.3 -79.2 127.8 -79.2Q127.2 -79.2 126.5 -78.9Q125.7 -78.6 125.1 -77.8Q125.1 -76.8 126.4 -75.8Q127.6 -74.8 129.6 -74.4ZM98.7 -9.5Q91.4 -9.5 86.7 -12.6L95.7 -18.3Q98.3 -17.3 101.8 -17.3Q108.9 -17.3 116.8 -22Q124.7 -26.6 133.1 -34.8Q130.4 -36.5 127.5 -38.4Q124.6 -40.2 121.4 -40.2Q119.4 -40.2 118 -39.2Q116.5 -38.3 113.6 -35L111.3 -36.7Q114.2 -42 116.6 -44.6Q118.9 -47.2 121 -48.1Q123.1 -48.9 125.2 -48.9Q127.8 -48.9 130.1 -47.8Q132.4 -46.6 134.6 -45.1Q136.8 -43.6 139.1 -42.5Q141.3 -41.3 143.6 -41.3Q146.2 -41.3 149.2 -43.3L151 -41.3L146.9 -36.6Q144.9 -34.3 143 -33.5Q141.1 -32.6 138.9 -32.6Q138.5 -32.6 138.2 -32.6Q131.7 -26 125.5 -20.8Q119.4 -15.6 112.9 -12.6Q106.3 -9.5 98.7 -9.5Z"/></svg><b>Huffaz</b></span>';
/* the opening animation: once per visit, and only where the logo can be seen */
function playLogo() {
  let done = null; try { done = sessionStorage.getItem('logoplayed'); } catch (e) { /* ignore */ }
  if (done) return;
  const l = $$('#side .nlogo, .authside .nlogo').filter((x) => { const r = x.getBoundingClientRect(); return r.width && r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; });
  if (!l.length) return;
  l.forEach((x) => { x.classList.add('play'); setTimeout(() => x.classList.remove('play'), 3200); });
  try { sessionStorage.setItem('logoplayed', '1'); } catch (e) { /* ignore */ }
}

const badgeSeen = {}, badgeNext = {};   // badge numbers from the last draw, to animate only when one goes up
function renderHeader() {
  if (subBusy) return;   // refreshAuth draws the header again as soon as the plan is known
  const full = !!session && hasAccess();   // search and recitation switch only for people who have paid (and the teacher)
  const items = session && isTeacher()
    ? [['/', 'home', t('navHome')], ['/review', 'check', t('review')], ['/students', 'grid', t('studentsTab')], ['/payments', 'money', t('tabPay')], ['/calltimes', 'headset', t('navCallTimes')], ['/surahs', 'book', t('surahs')], ['/goals-builder', 'flag', t('navBuilder')], ['/guide', 'help', t('navGuide')]]
    : session && !hasAccess()
    ? [['/pay', 'money', t('navPay')]]
    : session
    ? [['/', 'home', t('navHome')], ['/goals', 'flag', t('navGoals')], ['/map', 'grid', t('navMap')], ['/mine', 'wave', t('mine')], ['/surahs', 'book', t('surahs')], ...(sub && sub.plan === 'gold' ? [['/calls', 'headset', t('navCalls')]] : []), ['/how-it-works', 'list', t('navHow')]]
    : [['/', 'home', t('navHome')], ['/how-it-works', 'list', t('navHow')], ['/plans', 'money', t('navPlans')], ['/questions', 'help', t('faqTitle')]];
  const nb = (it) => { const n = session && !isTeacher() ? (it[0] === '/map' ? Object.keys(fixes).length : it[0] === '/mine' ? myNew : it[0] === '/calls' ? myCallNew : 0) : !(session && isTeacher()) ? 0 : it[0] === '/review' ? todo.rec + todo.goal : it[0] === '/payments' ? todo.pay : it[0] === '/calltimes' ? todo.call : it[0] === '/students' ? todo.stu : 0; const prev = badgeSeen[it[0]], bump = prev !== undefined && n > prev;   // a number that just went up pops once
    badgeNext[it[0]] = n; setTimeout(() => { Object.assign(badgeSeen, badgeNext); }, 0);
    return n ? `<em class="nbadge${bump ? ' bump' : ''}">${n}</em>` : ''; };
  const link = (it, cls = '') => `<a class="${cls}" href="${it[0]}"${it[3] ? ` data-scroll="${it[3]}"` : ''}>${ICONS[it[1]]}<span>${esc(it[2])}</span>${nb(it)}</a>`;
  const slink = (it, i) => `<a style="--i:${i}" href="${it[0]}"${it[3] ? ` data-scroll="${it[3]}"` : ''}><i class="ico ic-${it[1]}">${ICONS[it[1]]}</i><span>${esc(it[2])}</span>${nb(it)}</a>`;
  const who = (profile && profile.full_name) || (session && session.user && session.user.email) || '';
  const bottom = session
    ? `<a class="who" href="/profile"><span class="avatar">${esc(who.trim().charAt(0).toUpperCase())}</span><span class="whoname">${esc(who)}</span>${session && !isTeacher() && sub && (sub.plan === 'gold' || sub.plan === 'silver') && hasAccess() ? `<em class="plantag ${sub.plan}">${t(sub.plan)}</em>` : ''}</a>
       ${!isTeacher() && family.length > 1 ? `<a class="sidebtn" href="/who">${t('famSwitch')}</a>` : ''}
       <button class="sidebtn" id="logout">${t('logout')}</button>`
    : `<a class="sidebtn only-s" href="/login">${t('login')}</a>`;
  $('#side').innerHTML = `
    <div class="side-top">
      <a class="brand" href="/">${LOGO}${LOGONAME}</a>
      <button class="iconbtn sideclose" id="sideclose" aria-label="${esc(t('closeLabel'))}">${ICONS.close}</button>
    </div>
    <nav><span class="navpill" aria-hidden="true"></span>${items.map((it, i) => slink(it, i)).join('')}</nav>
    <div class="side-bottom">${bottom}</div>`;

  const dark = currentTheme() === 'dark';
  const themeLabel = dark ? t('lightMode') : t('darkMode');
  $('#top').innerHTML = `
    <button class="iconbtn menubtn" id="menubtn" aria-label="${esc(t('menuLabel'))}">${ICONS.menu}</button>
    ${full ? `<form class="gsearch" id="gsearch" role="search">${ICONS.search}<input id="gq" type="search" placeholder="${esc(t('search'))}" aria-label="${esc(t('search'))}"></form>` : '<span class="gsearch-gap"></span>'}
    <div class="hdrtools">
      <button class="langbtn" id="langbtn">${lang === 'ar' ? 'English' : 'العربية'}</button>
      ${session ? `<a class="profbtn" href="/profile" aria-label="${esc(t('profTitle'))}" title="${esc(t('profTitle'))}">${esc(who.trim().charAt(0).toUpperCase())}</a>` : ''}
      ${session ? '' : `<a class="loginlink hide-s" href="/login">${t('login')}</a><a class="btn gold small" href="/signup">${t('signup')}</a>`}
      <div class="ddwrap" id="ddwrap">
        <button class="menutop" id="topmenu" aria-haspopup="true" aria-expanded="false" aria-label="${esc(t('menuTop'))}">${ICONS.apps}<span class="mt-label">${t('menuTop')}</span></button>
        <div class="dd" id="dd" role="menu">
          ${!session ? `<a class="ddi" style="--i:0" href="/plans"><i class="ico ic-money">${ICONS.money}</i><span>${t('menuPlans')}</span></a>`
            : isTeacher() ? '' : `<a class="ddi" style="--i:0" href="/pay"><i class="ico ic-money">${ICONS.money}</i><span>${t('menuBilling')}</span></a>`}
          ${session && !isTeacher() && family.length > 1 ? `<a class="ddi" style="--i:0" href="/who"><i class="ico ic-user">${ICONS.user}</i><span>${t('famSwitch')}</span></a>` : ''}
          <div class="ddsep"></div>
          ${full ? `<div class="ddi ddrow" style="--i:1"><i class="ico ic-headset">${ICONS.headset}</i><span>${esc(t('riwayaMenu'))}</span>
            <div class="seg ${riwaya}" role="group" aria-label="${esc(t('riwayaTitle'))}"><b class="thumb"></b><button data-rw="hafs">${t('riwayaHafs')}</button><button data-rw="warsh">${t('riwayaWarsh')}</button></div></div>` : ''}
          <button class="ddi ${dark ? 'on' : ''}" style="--i:2" id="ddtheme" role="switch" aria-checked="${dark}"><i class="ico ic-moon">${dark ? ICON_MOON : ICON_SUN}</i><span>${t('darkLabel')}</span><b class="sw"><u></u></b></button>
          <button class="ddi" style="--i:3" id="ddshare"><i class="ico ic-share">${ICON_SHARE}</i><span>${t('shareSite')}</span></button>
          <div class="ddsep"></div>
          <a class="ddi" style="--i:4" href="/privacy"><i class="ico ic-shield">${ICONS.shield}</i><span>${t('privacy')}</span></a>
          <a class="ddi" style="--i:5" href="/terms"><i class="ico ic-list">${ICONS.list}</i><span>${t('terms')}</span></a>
          <a class="ddi" style="--i:6" href="/contact"><i class="ico ic-mail">${ICONS.mail}</i><span>${t('contactLbl')}</span></a>
        </div>
      </div>
    </div>`;

  const tabs = !session ? [] : isTeacher() ? items.filter((it) => !['/surahs', '/guide', '/goals-builder', '/calltimes'].includes(it[0])) : !hasAccess() ? items : [items[0], items[1], items[2], [items[3][0], items[3][1], t('tabRec')], items[4]];
  $('#tabbar').innerHTML = tabs.map((it) => link(it)).join('');
  document.body.classList.toggle('hastab', !!session);

  $('#menubtn').onclick = () => document.body.classList.add('navopen');
  $('#sideclose').onclick = closeNav;
  $('#backdrop').onclick = closeNav;
  $$('#side nav a, #tabbar a, #side .side-bottom a, #dd a').forEach((a) => {
    a.addEventListener('click', (e) => {
      closeNav();
      if (a.dataset.scroll && path() === '/') { e.preventDefault(); scrollToId(a.dataset.scroll); }
    });
  });
  if ($('#gq')) $('#gq').oninput = () => { if (path() === '/surahs' && window.surahDraw) window.surahDraw($('#gq').value); };
  if ($('#gsearch')) $('#gsearch').onsubmit = (e) => {
    e.preventDefault();
    const q = $('#gq').value.trim();
    if (path() === '/surahs' && window.surahDraw) window.surahDraw(q);
    else location.assign('/surahs?q=' + encodeURIComponent(q));
  };
  const ddwrap = $('#ddwrap');
  const setDD = (open) => { ddwrap.classList.toggle('open', open); $('#topmenu').setAttribute('aria-expanded', String(open)); };
  $('#topmenu').onclick = (e) => { e.stopPropagation(); setDD(!ddwrap.classList.contains('open')); };
  ddwrap.onclick = (e) => { if (e.target.closest('a')) setDD(false); };
  document.onclick = (e) => { if (!e.target.closest('#ddwrap')) setDD(false); };
  document.onkeydown = (e) => { if (e.key === 'Escape') setDD(false); };
  $('#ddtheme').onclick = () => { $('#ddtheme').classList.toggle('on'); setTimeout(toggleTheme, 240); };
  $('#ddshare').onclick = async () => {
    const data = { title: CONFIG.APP_NAME[lang], url: location.origin };
    const span = $('#ddshare span'), old = span.textContent;
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(data.url); span.textContent = t('shareCopied'); setTimeout(() => { span.textContent = old; }, 1800); }
    } catch (e) { /* the person closed the share sheet */ }
  };
  const switchRiwaya = async () => {
    riwaya = riwaya === 'warsh' ? 'hafs' : 'warsh';
    store.set('riwaya', riwaya);
    document.documentElement.setAttribute('data-riwaya', riwaya);
    Object.keys(preloaded).forEach((k) => delete preloaded[k]);
    stopPlayback();
    await loadCovered();
    renderHeader(); route(true);
  };
  $$('.riwbtn').forEach((b) => { b.onclick = switchRiwaya; });
  $$('#dd .seg button').forEach((b) => { b.onclick = () => { if (b.dataset.rw !== riwaya) switchRiwaya(); }; });
  $('#langbtn').onclick = () => {
    lang = lang === 'ar' ? 'en' : 'ar';
    store.set('lang', lang);
    applyLang(); renderHeader(); route(true);
  };
  const lo = $('#logout');
  if (lo) lo.onclick = async () => { await fullSignOut(); location.assign('/'); };
  mountHelper();
  markNav();
}

/* page-change feel: thin loading bar, jump to the top, and a soft fade-in of the new page */
function startProgress() {
  let bar = $('#progress');
  if (!bar) { bar = document.createElement('div'); bar.id = 'progress'; document.body.prepend(bar); }
  bar.className = ''; void bar.offsetWidth; bar.className = 'run';
}
async function endProgress(started) {
  const wait = Math.max(0, 350 - (Date.now() - started));
  if (wait) await new Promise((r) => setTimeout(r, wait));
  const bar = $('#progress'); if (bar) bar.className = 'done';
}
let routeNo = 0;   // if a newer drawing of the page has started, an older one must not touch it any more
async function route(keepScroll) {
  const my = ++routeNo;
  const started = Date.now();
  startProgress();
  if (keepScroll !== true && !location.hash) window.scrollTo(0, 0);
  let inner = false;
  const sk = setTimeout(() => { const a = $('#app'); if (a && my === routeNo && (!inner || $('[data-loading]', a))) a.innerHTML = SKELETON; }, 220);   // only if the page is slow, and never over a page that is already drawn
  try { if (session) {
    const badges = loadTodo();
    await loadGoalsDb();
    if (isTeacher() || ['/mine', '/calls'].includes(path())) await badges;   // other pages do not wait for the small red numbers
  } inner = true; if (my === routeNo) await routeInner(my); } catch (e) {
    if (my !== routeNo) return;
    console.error(e);
    const a = $('#app'); if (a) a.innerHTML = `<div class="card center" style="max-width:480px;margin:2rem auto"><p>${t('errGeneric')}</p><p><button class="primary" id="reloadbtn">${t('reloadNow')}</button></p></div>`;
    const rb = $('#reloadbtn'); if (rb) rb.onclick = () => location.reload();
  } finally {
    clearTimeout(sk);
    const app = $('#app'); app.classList.remove('enter'); void app.offsetWidth; app.classList.add('enter');
    endProgress(started);
    runCounts();
  }
}

/* page title, description and search-engine hints for every page */
function setMeta(title, desc, index) {
  document.title = title;
  const put = (sel, make, attr, val) => {
    let el = document.head.querySelector(sel);
    if (!el) { el = document.createElement(make); document.head.appendChild(el); }
    Object.entries(attr).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  };
  put('meta[name="description"]', 'meta', { name: 'description', content: desc });
  put('link[rel="canonical"]', 'link', { rel: 'canonical', href: location.origin + (path() === '/' ? '/' : path()) });
  put('meta[property="og:title"]', 'meta', { property: 'og:title', content: title });
  put('meta[property="og:description"]', 'meta', { property: 'og:description', content: desc });
  put('meta[property="og:url"]', 'meta', { property: 'og:url', content: location.origin + path() });
  const robots = document.head.querySelector('meta[name="robots"]');
  if (index) { if (robots) robots.remove(); }
  else put('meta[name="robots"]', 'meta', { name: 'robots', content: 'noindex' });
}

function seoFor(h) {
  const app = CONFIG.APP_NAME[lang].replace(/[\u064B-\u065F\u0670]/g, '');
  if (h === '/') return setMeta(`${app} | ${t('heroTitle')}`, t('heroText'), true);
  if (h.startsWith('/surah/')) {
    const s = surahs[parseInt(h.split('/')[2], 10) - 1];
    if (s) {
      const nm = lang === 'ar' ? s.name : s.englishName;
      return setMeta(`${lang === 'ar' ? s.name : `${s.englishName} (${s.name})`} | ${app}`,
        t('metaSurah').replace('{name}', nm).replace('{n}', s.numberOfAyahs), false);
    }
  }
  if (h === '/surahs') return setMeta(`${t('allSurahs')} | ${app}`, t('heroText'), false);
  if (h === '/contact') return setMeta(`${t('contactTitle')} | ${app}`, t('contactSub'), true);
  if (h === '/questions') return setMeta(`${t('faqTitle')} | ${app}`, t('qTitle'), true);
  if (h === '/plans') return setMeta(`${t('navPlans')} | ${app}`, t('plansMeta'), true);
  if (h === '/how-it-works') return setMeta(`${t('howTitle2')} | ${app}`, t('howSub'), true);
  if (h === '/goals-builder') return setMeta(`${t('gbTitle')} | ${app}`, `${t('gbTitle')} | ${app}`, false);
  if (h === '/calltimes') return setMeta(`${t('navCallTimes')} | ${app}`, `${t('navCallTimes')} | ${app}`, false);
  if (h === '/calls') return setMeta(`${t('navCalls')} | ${app}`, `${t('navCalls')} | ${app}`, false);
  if (h === '/known') return setMeta(`${t('knTitle')} | ${app}`, t('knIntro'), false);
  if (h.startsWith('/session/')) return setMeta(`${t('csTitle')} | ${app}`, t('csTitle'), false);
  if (h === '/profile') return setMeta(`${t('profTitle')} | ${app}`, `${t('profTitle')} | ${app}`, false);
  if (h === '/confirmed') return setMeta(`${t('confTitle')} | ${app}`, `${t('confTitle')} | ${app}`, false);
  if (h === '/credits') return setMeta(`${t('creditsLink')} | ${app}`, `${t('creditsLink')} | ${app}`, true);
  if (h === '/privacy') return setMeta(`${t('privacy')} | ${app}`, `${t('privacy')} | ${app}`, true);
  if (h === '/terms') return setMeta(`${t('terms')} | ${app}`, `${t('terms')} | ${app}`, true);
  return setMeta(app, t('heroText'), false);
}

function viewNotFound() {
  $('#app').innerHTML = `<div class="card center"><h2>${t('notFoundTitle')}</h2><p class="muted">${t('notFoundText')}</p>
    <a class="btn primary" href="/">${t('navHome')}</a></div>`;
}

async function routeInner(my) {
  document.body.classList.toggle('onpay', location.pathname.replace(/\/+$/, '') === '/pay' && !!waLink(''));
  unsentRec = false;   // the page is being redrawn
  stopPlayback();
  const app = $('#app');
  const h = path();
  markNav();
  closeNav();
  app.innerHTML = `<p class="muted center" data-loading>${t('loading')}</p>`;
  try {
    try {
      const need = (async () => { await loadSurahList(); if (riwaya === 'warsh') await ensureWarsh(); })();
      const pub = ['/login', '/signup', '/forgot', '/reset', '/confirmed', '/plans', '/questions', '/contact', '/how-it-works', '/privacy', '/terms', '/credits'];
      if (pub.includes(h) || (h === '/' && !session)) { need.catch(() => {}); await Promise.race([need, new Promise((ok) => setTimeout(ok, 2500))]); }   // these pages do not need the Quran list: never wait long for it
      else await need;
    } catch (e) {   // the Quran text service is down
      const plain = ['/login', '/signup', '/forgot', '/reset', '/confirmed', '/pay', '/plans', '/questions', '/contact', '/how-it-works', '/privacy', '/terms', '/credits', '/profile', '/who', '/payments', '/calltimes', '/calls'];
      if (!plain.includes(h) && !(h === '/' && !session)) throw e;
    }
    seoFor(h);
    if (session && !isTeacher() && family.length > 1 && !ss.get('fam_ok') && !['/who', '/plans', '/questions', '/contact', '/how-it-works', '/privacy', '/terms', '/credits', '/confirmed', '/login', '/signup', '/forgot', '/reset'].includes(h)) {
      history.replaceState(null, '', '/who'); markNav(); return viewWho();
    }
    if (h === '/who') return viewWho();
    if (session && !isTeacher() && !hasAccess() && !['/pay', '/how-it-works', '/plans', '/questions', '/contact', '/privacy', '/terms', '/credits', '/confirmed', '/profile', '/login', '/signup', '/forgot', '/reset'].includes(h)) { location.replace('/pay'); return; }
    if (!session && (h === '/surahs' || h.startsWith('/surah/'))) { location.replace('/login'); return; }
    if (h.startsWith('/surah/')) return await viewSurah(parseInt(h.split('/')[2], 10));
    if (h === '/login') return viewAuth('login');
    if (h === '/signup') return viewAuth('signup');
    if (h === '/forgot') return viewForgot();
    if (h === '/privacy') return viewPrivacy();
    if (h === '/terms') return viewTerms();
    if (h === '/credits') return viewCredits();
    if (h === '/confirmed') return viewConfirmed();
    if (h === '/profile') return session ? viewProfile() : (location.replace('/login'), undefined);
    if (h === '/reset') return viewReset();
    if (h === '/surahs') return await viewSurahs();
    if (h === '/plans') return viewPlans();
    if (h === '/questions') return viewQuestions();
    if (h === '/contact') return viewContact();
    if (h === '/how-it-works') return viewHow();
    if (session && isTeacher() && (['/goals', '/map', '/mine'].includes(h) || h.startsWith('/goals/'))) { location.replace('/review'); return; }
    if (h === '/goals-builder') return session && isTeacher() ? await viewGoalsBuilder() : (location.replace('/'), undefined);
    if (h === '/goals') return viewGoals();
    if (h === '/goals/teacher') return viewGoalsTeacher();
    if (h === '/goals/mine') return viewGoalsMine();
    if (h === '/map') return await viewMap();
    if (h === '/known') return session && !isTeacher() ? await viewKnown() : (location.replace(session ? '/' : '/login'), undefined);
    if (h.startsWith('/session/')) return session && isTeacher() ? await viewSession(h.split('/')[2]) : (location.replace('/'), undefined);
    if (h === '/mine') return await viewMine();
    if (h === '/calltimes') return session && isTeacher() ? await viewCallTimes() : (location.replace('/'), undefined);
    if (h === '/calls') return session && !isTeacher() ? await viewCalls() : (location.replace('/'), undefined);
    if (h === '/review') { if (reviewTab === 'students' || reviewTab === 'payments') reviewTab = 'pending'; reviewStudent = null; return await viewReview(); }
    if (h === '/students') { reviewTab = 'students'; reviewStudent = null; return await viewReview(); }
    if (h === '/payments') { reviewTab = 'payments'; reviewStudent = null; return await viewReview(); }
    if (h === '/guide') return viewGuide();
    if (h === '/pay') return await viewPay();
    if (h === '/') return await viewHome();
    return viewNotFound();
  } catch (e) {
    if (my !== routeNo) return;
    console.error(e);
    app.innerHTML = `<div class="msg err">${t('errGeneric')}</div>`;
  }
}

/* ---------------- views ---------------- */
const WAVE = (() => {
  const h = [6, 12, 20, 10, 26, 16, 30, 14, 22, 34, 18, 28, 12, 24, 32, 16, 22, 10, 18, 8, 14, 6];
  return `<svg viewBox="0 0 ${h.length * 8} 40" width="100%" height="40" fill="currentColor">${
    h.map((v, i) => `<rect x="${i * 8 + 1}" y="${(40 - v) / 2}" width="4" height="${v}" rx="2"/>`).join('')}</svg>`;
})();

function homeWhy() {
  if (session) return '';
  return `<section class="why">
      <h2>${t('whyTitle')}</h2>
      <p>${t('whyText')}</p>
    </section>`;
}

const FEAT_ICONS = {
  1: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5V5.5"/><path d="M9 8h7M9 12h5"/></svg>',
  2: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  3: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12.5l2.3 2.3 4.7-5"/></svg>',
  4: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>',
};

function homeFeatures() {
  if (session) return '';
  return `<section class="features">
      <div class="sectionhead"><h2>${t('featTitle')}</h2></div>
      <div class="featgrid">${[1, 2, 3, 4].map((i) => `
        <div class="feat">
          <span class="ficon">${FEAT_ICONS[i]}</span>
          <h3>${t('f' + i + 't')}</h3>
          <p>${t('f' + i + 'x')}</p>
        </div>`).join('')}</div>
    </section>`;
}

function homeCta() {
  if (session) return '';
  return `<section class="cta">
      <div>
        <h2>${t('ctaTitle')}</h2>
        <p>${t('ctaText')}</p>
      </div>
      <a class="btn gold" href="/signup">${t('signup')}</a>
    </section>`;
}

function homePricing() {
  if (session) return '';
  const card = (k, feats, tag) => `<div class="card pcard ${k}">${tag ? `<span class="ptag">${t('popular')}</span>` : ''}
      <h3>${t(k)}</h3><div class="price"><bdi>$${CONFIG.PLANS[k].usd}</bdi></div>
      <div class="muted small">${t('perMonth')}</div>
      <ul class="pfeat">${feats.map((f) => `<li>${ICONS.check}<span>${t(f)}</span></li>`).join('')}</ul>
      <a class="btn ${tag ? 'primary' : ''}" href="/signup">${t('choosePlan')}</a></div>`;
  return `<section class="pricing" id="pricing">
      <div class="sectionhead"><h2>${t('priceTitle')}</h2><p class="muted">${t('priceSub')}</p></div>
      <div class="plans">${card('silver', ['pf1', 'pf2', 'pf3'], false)}${card('gold', ['pf1', 'pf2', 'pf3', 'pf4'], true)}</div>
      <p class="center"><a class="btn" href="/plans">${t('seeAllPlans')}</a></p>
    </section>`;
}


const waNum = (p) => { let d = String(p || '').replace(/[^0-9+]/g, ''); if (d.startsWith('+')) d = d.slice(1); else if (d.startsWith('00')) d = d.slice(2); else if (d.startsWith('0')) d = '212' + d.slice(1); return d.replace(/\D/g, ''); };
const waLabel = (txt = 'WhatsApp') => (CONFIG.LOGOS.whatsapp ? `<img class="btnlogo" src="${esc(CONFIG.LOGOS.whatsapp)}" alt="">` : '') + txt;
const instaLabel = (txt) => (CONFIG.LOGOS.instagram ? `<img class="btnlogo" src="${esc(CONFIG.LOGOS.instagram)}" alt="">` : '') + txt;
const waLink = (msg) => (CONFIG.PAY.whatsapp ? `https://wa.me/${CONFIG.PAY.whatsapp.replace(/[^0-9]/g, '')}${msg ? `?text=${encodeURIComponent(msg)}` : ''}` : '');

function viewContact() {
  const wa = waLink('');
  $('#app').innerHTML = `
    <section class="plansintro center"><h1>${t('contactTitle')}</h1><p class="muted">${t('contactSub')}</p></section>
    <div class="contactbtns">
      ${wa ? `<a class="btn wabtn" href="${wa}" target="_blank" rel="noopener">${waLabel(t('cWhats'))}</a>` : ''}
      <a class="btn emailbtn" href="mailto:${CONFIG.CONTACT_EMAIL}"><span class="btnsvg" aria-hidden="true">${ICONS.mail}</span>${t('cEmail')}</a>
      ${CONFIG.INSTAGRAM ? `<a class="btn instabtn" href="${esc(CONFIG.INSTAGRAM)}" target="_blank" rel="noopener">${instaLabel(t('cInsta'))}</a>` : ''}
    </div>
    <form class="card contactform" id="cform" novalidate>
      <label for="cn">${t('cName')}</label><input id="cn" maxlength="80" autocomplete="name" value="${session && profile && profile.full_name ? esc(profile.full_name) : ''}">
      <label for="ce">${t('cEmailF')}</label><input id="ce" type="email" maxlength="120" autocomplete="email" value="${session && !isChild() ? esc(session.user.email || '') : ''}">
      <label for="cm">${t('cMsg')}</label><textarea id="cm" rows="5" maxlength="2000"></textarea>
      <input id="cweb" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <p><button class="primary" id="csend" type="submit">${t('cSend')}</button></p><div id="cmsg" aria-live="polite"></div>
    </form>
    <p class="center muted">${t('cReply')} <a href="/questions">${t('cQuick')}</a></p>`;
  $('#cform').onsubmit = async (e) => {
    e.preventDefault();
    const name = $('#cn').value.trim(), email = $('#ce').value.trim(), message = $('#cm').value.trim();
    const box = $('#cmsg');
    if ($('#cweb').value) { box.innerHTML = `<div class="msg ok">${t('cSent')}</div>`; return; }   // hidden field filled = a bot
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || message.length < 3) { box.innerHTML = `<div class="msg err">${t('cFill')}</div>`; return; }
    $('#csend').disabled = true;
    const { error } = await db.from('contact_messages').insert({ name, email, message });
    if (error) {
      console.error(error);
      $('#csend').disabled = false;
      box.innerHTML = `<div class="msg err">${/rate|limit|many/i.test(error.message || '') ? t('cWait') : t('cErr')}</div>`;
      return;
    }
    $('#cform').reset();
    box.innerHTML = `<div class="msg ok">${t('cSent')}</div>`;
  };
}

/* little help button in the corner: tap a question, read the answer; WhatsApp and email below */
const HELPER_Q = [[1, 12], [2, 14], [3, 5], [4, 13], [5, 10], [6, 15]];   // [button number, index in the Questions page list]

function mountHelper() {
  let el = document.getElementById('helper');
  if (el) el.remove();
  el = document.createElement('div');
  el.id = 'helper';
  el.className = 'helper';
  const wa = waLink('');
  el.innerHTML = `
    <div class="hpanel" id="hpanel" role="dialog" aria-label="${esc(t('helperTitle'))}" hidden>
      <div class="hhead"><span class="hbot">${LOGO}</span><b>${t('helperTitle')}</b><button class="hx" id="hclose" aria-label="${esc(t('helperClose'))}">\u00d7</button></div>
      <div class="hbody" id="hbody"></div>
    </div>
    <button class="hfab" id="hfab" aria-label="${esc(t('helperAria'))}" aria-expanded="false">${ICONS.help}</button>
    ${wa ? `<a class="payhelp" href="${waLink(t('phMsg'))}" target="_blank" rel="noopener"><img src="${esc(CONFIG.LOGOS.whatsapp)}" alt=""><span><b>${t('phAsk')}</b>${t('phGo')}</span></a>` : ''}`;   // the WhatsApp badge takes the place of the question mark on the payment page
  document.body.appendChild(el);
  const body = el.querySelector('#hbody');
  const links = `<div class="hlinks">${wa ? `<a class="btn small wabtn" href="${wa}" target="_blank" rel="noopener">${waLabel()}</a>` : ''}<a class="btn small" href="/contact">${t('contactLbl')}</a></div>`;
  const more = `<a class="hmore" href="/questions">${t('helperMore')} \u203a</a>`;
  const home = () => {
    body.innerHTML = `${links}<div class="hbubble">${t('helperHi')}</div>${HELPER_Q.map((q) => `<button class="hq" data-q="${q[1]}">${t('hq' + q[0])}</button>`).join('')}${more}`;
    body.querySelectorAll('[data-q]').forEach((b) => { b.onclick = () => answer(+b.dataset.q, b.textContent); });
  };
  const answer = (i, q) => {
    body.innerHTML = `${links}<div class="hme">${esc(q)}</div><div class="hbubble">${t('qa' + i)}</div><button class="hq" id="hback">\u2039 ${t('helperBack')}</button>${more}`;
    body.querySelector('#hback').onclick = home;
  };
  home();
  const panel = el.querySelector('#hpanel'), fab = el.querySelector('#hfab');
  const toggle = (open) => { panel.hidden = !open; fab.setAttribute('aria-expanded', String(open)); el.classList.toggle('open', open); };
  fab.onclick = () => toggle(panel.hidden);
  el.querySelector('#hclose').onclick = () => { toggle(false); fab.focus(); };
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggle(false); });
}

const FAQ_GROUPS = [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 0, 2];

function viewQuestions() {
  const P = CONFIG.PAY, wa = P.whatsapp ? `https://wa.me/${P.whatsapp.replace(/[^0-9]/g, '')}` : '';
  $('#app').innerHTML = `<section class="plansintro center"><h1>${t('qTitle')}</h1></section>` +
    [0, 1, 2, 3].map((g) => `<section class="faq faqgroup"><h2>${t('qg' + g)}</h2>${FAQ_GROUPS.map((x, i) => (x === g ? `<details><summary>${t('qq' + (i + 1))}</summary><p>${t('qa' + (i + 1))}</p></details>` : '')).join('')}</section>`).join('') +
    `<div class="card center qcta"><p><b>${t('qCta')}</b></p><p>${wa ? `<a class="btn primary" href="${wa}" target="_blank" rel="noopener">WhatsApp</a> ` : ''}<a class="btn" href="mailto:${CONFIG.CONTACT_EMAIL}">${t('contactLbl')}</a></p></div>`;
}

function homeFaq() {
  if (session) return '';
  return `<section class="faq" id="faq">
      <div class="sectionhead"><h2>${t('faqTitle')}</h2></div>
      ${[1, 2, 3, 4].map((i) => `<details><summary>${t('faq' + i + 'q')}</summary><p>${t('faq' + i + 'a')}</p></details>`).join('')}
      <p class="center"><a class="btn" href="/questions">${t('seeAllQ')}</a></p>
    </section>`;
}

/* hero illustration: a horseshoe arch, tiled floor band and a Quran open on a wooden stand */
const HERO_ART = `<svg class="heroart" viewBox="0 0 360 400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8f0da"/><stop offset="1" stop-color="#e9d8ae"/></linearGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c4" stop-opacity=".75"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient>
    <pattern id="zl" width="26" height="26" patternUnits="userSpaceOnUse">
      <rect width="26" height="26" fill="#0f4c3a"/>
      <g fill="none" stroke="#d9b45a" stroke-width="1.2"><rect x="6" y="6" width="14" height="14"/><rect x="6" y="6" width="14" height="14" transform="rotate(45 13 13)"/></g>
    </pattern>
    <clipPath id="archclip"><path d="M60 400V232A130 130 0 1 1 300 232V400Z"/></clipPath>
  </defs>
  <path d="M42 400V234A148 148 0 1 1 318 234V400Z" fill="none" stroke="#d9b45a" stroke-width="2" opacity=".6"/>
  <path d="M60 400V232A130 130 0 1 1 300 232V400Z" fill="url(#wall)" stroke="#d9b45a" stroke-width="3"/>
  <g clip-path="url(#archclip)">
    <polygon points="0,40 150,0 300,400 60,400" fill="url(#beam)"/>
    <rect x="40" y="328" width="280" height="80" fill="url(#zl)"/>
    <rect x="40" y="324" width="280" height="6" fill="#d9b45a"/>
    <ellipse cx="180" cy="334" rx="86" ry="9" fill="#000" opacity=".16"/>
  </g>
  <g class="lantern"><line x1="180" y1="62" x2="180" y2="96" stroke="#b8913a" stroke-width="2"/>
  <path d="M169 96h22l6 14-6 24h-22l-6-24z" fill="#d9b45a" stroke="#a37d22" stroke-width="1.5"/>
  <path d="M174 106h12M172 118h16" stroke="#a37d22" stroke-width="1.2"/></g>
  <g transform="rotate(28 180 312)"><rect x="112" y="306" width="136" height="11" rx="5.5" fill="#8a5a32"/></g>
  <g transform="rotate(-28 180 312)"><rect x="112" y="306" width="136" height="11" rx="5.5" fill="#6f4627"/></g>
  <polygon points="108,232 178,246 178,304 104,288" fill="#fbf6e6" stroke="#8a5a32" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="252,232 182,246 182,304 256,288" fill="#f6efd8" stroke="#8a5a32" stroke-width="3" stroke-linejoin="round"/>
  <g stroke="#0f4c3a" stroke-width="1.6" stroke-linecap="round" opacity=".7">
    <path d="M118 247l50 10M118 257l50 10M118 267l50 10M118 277l50 10"/>
    <path d="M242 247l-50 10M242 257l-50 10M242 267l-50 10M242 277l-50 10"/>
  </g>
  <path d="M118 247l12 2.4M242 247l-12 2.4" stroke="#b8913a" stroke-width="2" stroke-linecap="round"/>
  <line x1="180" y1="246" x2="180" y2="304" stroke="#8a5a32" stroke-width="3"/>
</svg>`;

const STEP_ICONS = ['headphones', 'mic', 'check'];

function homeHero(dash, pending) {
  if (session && isTeacher()) {
    const first = profile && profile.full_name ? profile.full_name.trim().split(/\s+/)[0] : '';
    const sep = lang === 'ar' ? '\u060c ' : ', ';
    return `<section class="hero2 orn dash">
        <div class="hero2-text">
          <h1>${esc(t('greeting'))}${first ? sep + esc(first) : ''}</h1>
          <p>${esc(pending ? t('teachHeroN').replace('{n}', pending) : t('teachHeroNone'))}</p>
          ${todo.pay ? `<p><b>${esc(t('teachPayN').replace('{n}', todo.pay))}</b></p>` : ''}
          <div class="actions"><a class="btn gold" href="/review">${esc(t('reviewBtn'))}</a>${todo.pay ? `<a class="btn" id="gopay" href="/payments">${esc(t('teachPayBtn'))}</a>` : ''}</div>
        </div>
        <div class="ring plain"><div class="ringtxt"><b>${pending}</b><span>${esc(t('pendingTab'))}</span></div></div>
      </section>`;
  }
  const TOTAL_AYAHS = riwaya === 'warsh' ? 6214 : 6236;
  if (session) {
    const approved = Object.values(covered).reduce((sum, set) => sum + set.size, 0);
    const first = profile && profile.full_name ? profile.full_name.trim().split(/\s+/)[0] : '';
    const sep = lang === 'ar' ? '، ' : ', ';
    const pct = approved ? Math.max(0.8, (approved / TOTAL_AYAHS) * 100) : 0;
    const line = approved
      ? t('progressLine').replace('{a}', approved.toLocaleString('en'))
      : t('progressNone');
    const gs = goalsState();
    const curGoal = gs.cur >= 0 ? gs.list[gs.cur] : null;
    const nextStep = curGoal ? (curGoal.steps.find((x) => x.state === 'prog') || curGoal.steps.find((x) => x.state !== 'done')) : null;
    const cta = nextStep ? (nextStep.state === 'prog' ? t('dashContinue') : t('dashStart')).replace('{name}', stepName(nextStep)) : '';
    const ctaHref = nextStep ? stepLink(nextStep) : '/surahs';
    const allSteps = gs.list.reduce((m, x) => m + x.steps.length, 0), allDone = gs.list.reduce((m, x) => m + x.done, 0);
    const R = 54, C = 2 * Math.PI * R, off = C * (1 - Math.min(1, approved / TOTAL_AYAHS));
    const ring = `<div class="ring" role="img" aria-label="${esc(line)}">
        <svg viewBox="0 0 140 140" width="150" height="150"><circle cx="70" cy="70" r="${R}" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="11"/>
          ${approved ? `<circle cx="70" cy="70" r="${R}" fill="none" stroke="var(--hero-gold)" stroke-width="11" stroke-linecap="round" transform="rotate(-90 70 70)"/>` : ''}</svg>
        <div class="ringtxt">${approved ? `<b data-count="${approved}">${approved.toLocaleString('en')}</b><span>${t('ringAyahs')}</span>` : `<b class="bism">${t('ringBegin')}</b><span>${t('ringBeginSub')}</span>`}</div></div>`;
    let goalHtml;
    if (curGoal) {
      const idx = curGoal.steps.findIndex((x) => x.state !== 'done');
      const from = Math.max(0, Math.min(idx - 1, curGoal.steps.length - 5));
      const shown = curGoal.steps.slice(from, from + 5);
      const strip = shown.map((x) => {
        const label = x.state === 'done' ? t('stMemorized') : x.state === 'prog' ? t('stAlmost') : t('legNone');
        return `<a class="jtile ${x.state}" href="${stepLink(x)}">
            <span class="jicon">${x.state === 'done' ? ICONS.check : x.state === 'prog' ? ICONS.wave : ICONS.book}</span>
            <b>${esc(stepTitle(x))}</b>${stepSub(x)}<small>${esc(label)}</small>
            <i class="sline"></i></a>`;
      }).join('');
      const gp = Math.round(curGoal.got / curGoal.total * 100);
      goalHtml = `<section class="journey">
        <div class="sectionhead"><div><small class="goalno">${esc((curGoal.g.jid && jnName(curGoal.g.jid) ? jnName(curGoal.g.jid) + ' \u00b7 ' : '') + t('goalLabel').replace('{n}', gs.cur + 1).replace('{m}', gs.list.length))}</small>${/^(Stage|المرحلة) \d+$/.test(curGoal.g[lang]) ? '' : `<h2>${esc(curGoal.g[lang])}</h2>`}</div><a class="more" href="/goals">${t('seeGoal')}</a></div>
        <div class="goalbar" role="img" aria-label="${gp}%"><i style="width:${gp}%"></i><span data-count="${gp}" data-suf="%">${gp}%</span></div>
        <div class="jstrip">${strip}</div>
        <div class="jpath" aria-hidden="true" style="--fill:${Math.max(0, (idx - from)) / 4 * 80}%">${shown.map((x, i) => `<span class="pnode ${x.state}" style="--i:${i}"></span>`).join('')}</div>
      </section>`;
    } else {
      goalHtml = `<section class="journey"><div class="card center">${t('goalAllDone')}</div></section>`;
    }
    const dueN = dueSurahs().length;
    const row = (ic, txt, btn) => `<div class="trow"><i class="ico ${ic[1]}">${ICONS[ic[0]]}</i><span class="grow">${txt}</span>${btn}</div>`;
    const rows = [
      row(['book', 'ic-book'], `<b>${esc(cta || t('allSurahs'))}</b>`, `<a class="btn gold small" href="${ctaHref}">${esc(t('todayOpen'))}</a>`),
      dueN ? row(['clock', 'ic-clock'], esc(t('dueCount').replace('{n}', dueN)), `<a class="btn small" href="/map">${esc(t('todayOpen'))}</a>`) : '',
      homeS.waiting ? row(['headphones', 'ic-headset'], esc(t(homeS.waiting === 1 ? 'todayWait1' : 'todayWaitN').replace('{n}', homeS.waiting)), `<a class="btn small" href="/mine">${esc(t('todayView'))}</a>`) : '',
    ].join('');
    const weekLine = homeS.sent ? `<p class="weekline">${esc(t('weekLine').replace('{a}', homeS.sent).replace('{b}', homeS.appr))}</p>` : `<p class="weekline">${esc(t('weekNone'))}</p>`;
    const streak = homeS.streak ? `<span class="streak" title="${esc(t('streakTip'))}">${ICONS.flame}${esc(t('streakN').replace('{n}', homeS.streak))}</span>` : '';
    return `<section class="hero2 orn dash${sub && sub.plan === 'gold' && hasAccess() ? ' goldhero' : ''}">
        <div class="hero2-text">
          <h1>${esc(t('greeting'))}${first ? sep + esc(first) : ''}</h1>
          <p>${esc(line)}</p>
          ${streak}
          ${allDone ? `<div class="trust">${esc(t('surahsDone').replace('{n}', allDone))}</div>` : ''}
        </div>
        ${ring}
      </section>
      ${gentleBanner()}
      <section class="card today">
        <h2>${esc(t('todayTitle'))}</h2>
        ${rows}
        ${weekLine}
        <a class="more" href="/goals">${esc(t('todayGoals'))}</a>
      </section>
      ${dash || ''}`;
  }
  return `<section class="hero2 orn">
      <div class="hero2-text">
        <h1>${t('heroTitle')}</h1>
        <p>${t('heroText')}</p>
        <div class="actions">
          <a class="btn gold" href="/signup">${t('signup')}</a>
        </div>
        <div class="trust">${t('heroTrust')}</div>
      </div>
      <div class="hero2-art">
        ${HERO_ART}
        <div class="sample floatcard" aria-hidden="true">
          <div class="quran">قُلْ هُوَ ٱللَّهُ أَحَدٌ ﴿١﴾</div>
          <div class="ref">${t('sampleRef')}</div>
          <div class="wave">${WAVE}</div>
          <div class="tnote">${t('sampleNote')}</div>
          <div class="verified">${CHECK_CIRCLE}<span>${t('sampleOk')}</span></div>
        </div>
      </div>
    </section>
    <section class="howit orn" id="how">
      <h2>${t('navHow')}</h2>
      <ol class="steps2">
        ${[1, 2, 3].map((n) => `<li><span class="sicon">${ICONS[STEP_ICONS[n - 1]]}</span><h3>${n}. ${t('step' + n + 'Title')}</h3><p>${t('step' + n + 'Text')}</p></li>`).join('<li class="arrow" aria-hidden="true">›</li>')}
      </ol>
      <p class="center"><a class="btn" href="/how-it-works">${t('howMore')}</a></p>
    </section>
    ${homePreview()}`;
}

function viewHow() {
  const steps = [['flag', 'ic-flag'], ['headset', 'ic-headset'], ['book', 'ic-book'], ['wave', 'ic-wave'], ['check', 'ic-check']];
  const li = (n, ic, cls, body) => `<li class="tstep"><span class="tnum">${n}</span><div class="card tcard"><i class="ico ${cls}">${ICONS[ic]}</i><div>${body}</div></div></li>`;
  const main = steps.map((x, i) => li(i + 1, x[0], x[1], `<h2>${t('hw' + (i + 1) + 't')}</h2><p>${t('hw' + (i + 1) + 'p')}</p>`)).join('');
  const colors = li(6, 'list', 'ic-list', `<h2>${t('hw6t')}</h2><p>${t('hw6p')}</p>
      <div class="legend3"><div class="lg green"><b></b><span><strong>${t('hwGreen')}</strong>${t('hwGreenP')}</span></div>
      <div class="lg yellow"><b></b><span><strong>${t('hwYellow')}</strong>${t('hwYellowP')}</span></div>
      <div class="lg white"><b></b><span><strong>${t('hwWhite')}</strong>${t('hwWhiteP')}</span></div></div>`);
  const map = li(7, 'grid', 'ic-grid', `<h2>${t('hwMapT')}</h2><p>${t('hwMapP')}</p>
      <div class="legend3"><div class="lg green"><b></b><span><strong>${t('legFresh')}</strong></span></div>
      <div class="lg yellow"><b></b><span><strong>${t('legAging')}</strong></span></div>
      <div class="lg red"><b></b><span><strong>${t('legDue')}</strong></span></div></div>`);
  const gold = `<li class="tstep"><span class="tnum gold">8</span><div class="card tcard goldcard"><i class="ico ic-star">${ICONS.star}</i><div><span class="ptag static">${t('hwGoldTag')}</span><h2>${t('hw7t')}</h2><p>${t('hw7p')}</p></div></div></li>`;
  const good = [['mail', 'ic-mail'], ['shield', 'ic-shield'], ['list', 'ic-list'], ['help', 'ic-help'], ['user', 'ic-user'], ['headset', 'ic-headset']].map((x, i) =>
    `<div class="card goodcard"><i class="ico ${x[1]}">${ICONS[x[0]]}</i><h2>${t('hwg' + (i + 1) + 't')}</h2><p>${t('hwg' + (i + 1) + 'p')}</p></div>`).join('');
  const cta = !session ? `<a class="btn primary" href="/signup">${t('hwStart')}</a>` : isTeacher() ? '' : `<a class="btn primary" href="/goals">${t('hwGoals')}</a>`;
  $('#app').innerHTML = `<section class="howpage">
      <header class="howhead"><h1>${t('howTitle2')}</h1><p class="muted">${t('howSub')}</p></header>
      <ol class="timeline">${main}${colors}${map}${gold}</ol>
      <h2 class="goodtitle">${t('hwGoodT')}</h2><div class="goodgrid">${good}</div>
      ${cta ? `<p class="center howcta">${cta}</p>` : ''}
    </section>`;
  const items = $$('.tstep');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
    items.forEach((x) => io.observe(x));
  } else items.forEach((x) => x.classList.add('in'));
}


function homePreview() {
  const v = CONFIG.PREVIEW_VIDEO;
  if (!v) return '';   // no video yet: show nothing
  let inner;
  if (v && /\.(mp4|webm)$/i.test(v)) inner = `<video controls playsinline preload="metadata" src="${esc(v)}"></video>`;
  else if (v) inner = `<iframe src="${esc(v)}" title="${esc(t('previewTitle'))}" loading="lazy" allowfullscreen allow="encrypted-media; picture-in-picture"></iframe>`;
  else inner = `<div class="vsoon"><span class="vplay">\u25b6</span><p>${t('previewSoon')}</p></div>`;
  return `<section class="preview" id="preview"><h2>${t('previewTitle')}</h2><div class="vframe">${inner}</div></section>`;
}

/* the whole Quran as one map: all 114 surahs always have their place, and the memorized ones light up */
async function viewMap() {
  const app = $('#app');
  if (!session) { location.assign('/login'); return; }
  const claims = await loadClaims(session.user.id, riwaya), wait = new Set(waitingClaims(claims, myChecks));
  const order = orderedSurahs().map((s) => s.number), nm = (n) => surahTitle(surahs[n - 1]);
  const got = (n) => (covered[n] ? covered[n].size : 0);
  const stOf = (n) => (got(n) ? freshness(n).state : wait.has(n) ? 'wait' : 'none');
  const have = order.filter(got);
  const say = (n) => {   // how this surah is doing, in one line
    const l = fixAyahs(n), st = stOf(n), out = [];
    if (l.some((a) => !fixes[n][a].ok)) out.push(t('mpAgain'));
    else {
      if (l.length) out.push(t(l.length === 1 ? 'mpFix1' : 'mpFixN').replace('{n}', l.length));
      if (got(n) && got(n) + l.length < ayahCount(n)) out.push(t('mpPart').replace('{a}', got(n)).replace('{b}', ayahCount(n)));
      if (st === 'due' || st === 'aging' || !out.length) out.push(t({ due: 'mpNow', aging: 'mpSoon', wait: 'mpWaitL', none: 'mpNotL' }[st] || 'mpStrong'));
    }
    return out.join(' \u00b7 ');
  };
  // surahs that became green since the last visit light up
  const key = `mapseen_${session.user.id}_${riwaya}`;
  let seen = []; try { seen = JSON.parse(store.get(key) || '[]'); } catch (e) { /* ignore */ }
  const fresh = have.filter((n) => !seen.includes(n));
  store.set(key, JSON.stringify(have));
  const tile = (n) => {
    const f = fixAyahs(n).length, part = got(n) && got(n) < ayahCount(n), k = fresh.indexOf(n);
    return `<button type="button" class="mt ${stOf(n)}${k >= 0 ? ' lit' : ''}" ${k >= 0 ? `style="--i:${Math.min(k, 20)}"` : ''} data-m="${n}" aria-pressed="false" aria-label="${esc(`${n}. ${nm(n)}. ${say(n)}`)}"><b>${n}</b><span>${esc(nm(n))}</span>${f ? `<em class="fixn">${f}</em>` : ''}${part ? `<u style="--p:${Math.round(got(n) / ayahCount(n) * 100)}%"></u>` : ''}</button>`;
  };
  const leg = (c, k) => `<span><i class="mdot ${c}"></i>${t(k)}</span>`;
  app.innerHTML = `<div class="maphead"><h1>${t('navMap')}</h1><b>${esc(t('mpKnown').replace('{a}', have.length))}</b><span class="muted">${t('mpTap')}</span></div>
    <div class="legend">${leg('fresh', 'mpStrong')}${leg('aging', 'mpSoon')}${leg('due', 'mpNow')}${wait.size ? leg('wait', 'mpWaitS') : ''}${leg('none', 'mpNot')}${Object.keys(fixes).length ? `<span><em class="fixn still">1</em>${t('legFix')}</span>` : ''}</div>
    <div class="qmap">${order.map(tile).join('')}</div>
    <div class="mbox" id="mbox" aria-live="polite"></div>`;
  const box = $('#mbox');
  let cur = 0;
  const pick = (n) => {
    cur = n;
    $$('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.m === n)));
    box.classList.toggle('on', !!n);
    if (!n) { box.innerHTML = ''; return; }
    const l = fixAyahs(n), again = l.some((a) => !fixes[n][a].ok), st = stOf(n);
    const [href, lab] = l.length && !again ? [fixLink(n), 'mpFixBtn'] : again || !got(n) ? [st === 'wait' ? '/known' : `/surah/${n}`, st === 'wait' ? 'khSee' : 'mpOpen'] : [`/surah/${n}`, st === 'fresh' ? 'mpOpen' : 'mpRevBtn'];
    box.innerHTML = `<div class="mbrow"><i class="mdot ${st}"></i><div class="grow"><b>${n}. ${esc(nm(n))}</b><small>${esc(say(n))}</small></div><a class="btn small primary" href="${href}">${t(lab)}</a><button type="button" class="xbtn" id="mbx" aria-label="${esc(t('mpClose'))}">\u00d7</button></div>
      ${l.length ? `<div class="fixtext ${riwaya === 'warsh' ? 'warsh' : ''}" id="mbt">\u2026</div>` : ''}`;
    $('#mbx').onclick = () => { const b = $(`[data-m="${n}"]`); pick(0); if (b) b.focus({ preventScroll: true }); };
    if (l.length) loadAyahs(n, riwaya).then((txt) => markedAyahs(txt.ar, 1, ayahCount(n), fixMarks(n), { only: true }), () => esc(l.map((a) => t('mkAyah').replace('{a}', a)).join(' \u00b7 ')))
      .then((h) => { if (cur === n && $('#mbt')) $('#mbt').innerHTML = h; });
  };
  $$('[data-m]').forEach((b) => { b.onclick = () => pick(cur === +b.dataset.m ? 0 : +b.dataset.m); });
}

async function homeFeedback() {
  let r = null;
  try {
    const cols = 'surah_number,from_ayah,to_ayah,status,teacher_note,reviewed_at,riwaya';
    const ask = (c) => db.from('recordings').select(c).eq('student_id', session.user.id).neq('status', 'pending').order('reviewed_at', { ascending: false }).limit(1);
    let res = await ask(cols + ',marks');
    if (res.error) res = await ask(cols);
    r = res.data && res.data[0];
  } catch (e) { /* ignore */ }
  const body = r
    ? `<div class="row"><b class="grow">${esc(surahName(r.surah_number))} · ${t('ayahRange')} ${r.from_ayah}\u2013${r.to_ayah}</b>${statusBadge(r.status)}</div>
       ${r.teacher_note ? `<p class="fnote">\u201c${esc(r.teacher_note)}\u201d</p>` : ''}
       ${(r.marks || []).length ? `<p class="fnote mkline"><a href="/mine">${t('mkHome').replace('{n}', r.marks.length)}</a></p>` : ''}`
    : `<p class="muted">${t('feedNone')}</p>`;
  return `<section class="card orn feedcard"><h3>${t('feedTitle')}</h3>${body}<a class="more" href="/mine">${t('feedAll')}</a></section>`;
}

async function extendSub(sid, plan, reqId, days = 30) {
  if (reqId) {   // one single action in the database: a notice can never be counted twice
    const { error } = await db.rpc('confirm_payment', { p_req: reqId, p_days: days });
    if (error) throw error;
    return;
  }
  const { data: cur, error: e0 } = await db.from('subscriptions').select('paid_until').eq('student_id', sid).maybeSingle();
  if (e0) throw e0;   // never guess the end date
  const today = new Date(new Date().toISOString().slice(0, 10)).getTime();
  const from = cur && new Date(cur.paid_until).getTime() > today ? new Date(cur.paid_until).getTime() : today;
  const until = new Date(from + days * DAY).toISOString().slice(0, 10);
  const { error } = await db.from('subscriptions').upsert({ student_id: sid, plan, paid_until: until, updated_at: new Date().toISOString() });
  if (error) throw error;
}

const PAYICON = {
  bank: ['#1f5f8b', '<path d="M3 10l9-6 9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20h18"/>'],
  paypal: ['#2a4f9e', '<rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M3 10.5h18"/><path d="M7 15h3"/>'],
  wu: ['#b58a1b', '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c3 3.2 3 13.8 0 17M12 3.5c-3 3.2-3 13.8 0 17"/>'],
  remitly: ['#16856b', '<path d="M21 4L3 11l7 2.5L12.5 21z"/><path d="M10 13.5L21 4"/>'],
};
const payBadgeIcon = (k) => `<span class="paybadge" style="background:${PAYICON[k][0]}"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PAYICON[k][1]}</svg></span>`;
const payBadge = (k) => {
  const L = [].concat(CONFIG.LOGOS[k] || []);
  if (!L.length) return payBadgeIcon(k);
  return L.map((u) => `<span class="paybadge logo ${/-dark\./.test(u) ? 'dark' : ''}"><img src="${esc(u)}" alt=""></span>`).join('');
};

const priceLine = (p) => `${p.mad} MAD \u00b7 \u20ac${p.eur} \u00b7 $${p.usd}`;

const isYearly = (r) => !!(CONFIG.YEARLY_MONTHS && CONFIG.YEARLY_MONTHS < 12) && (r.reference || '').startsWith('[yearly]');   // only when a yearly offer exists
const curSym = { mad: 'MAD', eur: '\u20ac', usd: '$' };
const fmtMoney = (v, c) => (c === 'mad' ? `${v} MAD` : `${curSym[c]}${v}`);

function viewPlans() {
  const app = $('#app');
  const P = CONFIG.PAY, wa = P.whatsapp ? `https://wa.me/${P.whatsapp.replace(/[^0-9]/g, '')}` : '';
  const staff = session && isTeacher();
  const cur = 'usd'; let bill = store.get('planbill') || 'month';
  if (!CONFIG.YEARLY_MONTHS || CONFIG.YEARLY_MONTHS >= 12) bill = 'month';
  const free = 12 - CONFIG.YEARLY_MONTHS;
  const methods = [['bank', 'mBank'], ['paypal', 'mPaypal'], ['wu', 'mWu'], ['remitly', 'mRemitly']];
  const feats = { silver: ['cf1', 'cf2', 'cf3', 'cf4', 'cf5'], gold: ['cf1', 'cf2', 'cf3', 'cf4', 'cf5', 'cf6'] };
  const draw = () => {
    const yearly = bill === 'year';
    $('#plancards').innerHTML = ['silver', 'gold'].map((k) => {
      const m = CONFIG.PLANS[k][cur];
      const price = yearly ? m * CONFIG.YEARLY_MONTHS : m;
      const cta = staff ? '' : session
        ? `<a class="btn ${k === 'gold' ? 'primary' : ''}" href="/pay?plan=${k}&term=${yearly ? 'year' : 'month'}">${t('getPlan').replace('{plan}', t(k))}</a>`
        : `<a class="btn ${k === 'gold' ? 'primary' : ''}" href="/signup">${t('choosePlan')}</a>`;
      return `<div class="card pcard ${k}">${k === 'gold' ? `<span class="ptag">${t('bestValue')}</span>` : ''}
        <h3>${t(k)}</h3>
        <div class="price"><bdi>${fmtMoney(price, cur)}</bdi></div>
        <div class="muted small">${yearly ? `${t('perYear')} \u00b7 <bdi>${t('permonthEq').replace('{p}', fmtMoney(Math.round(price / 12 * 10) / 10, cur))}</bdi>` : t('perMonth')}</div>
        <ul class="pfeat">${feats[k].map((f) => `<li>${ICONS.check}<span>${t(f)}</span></li>`).join('')}</ul>${cta}</div>`;
    }).join('');
    $$('[data-bill]').forEach((b) => b.classList.toggle('on', b.dataset.bill === bill));
  };
  app.innerHTML = `
    <section class="plansintro center"><h1>${t('plansTitle')}</h1><p class="muted">${t('plansSub')}</p></section>
    ${CONFIG.TRIAL_DAYS > 0 ? `<div class="card planstrip">${esc(t('trialLine').replace('{n}', CONFIG.TRIAL_DAYS))}</div>` : ''}
    ${free > 0 && CONFIG.YEARLY_MONTHS ? '' : `<p class="monthnote">${ICONS.check}<span>${t('monthNote')}</span></p>`}
    <div class="plantoggles">
      ${free > 0 && CONFIG.YEARLY_MONTHS ? `<div class="pseg" role="group"><button data-bill="month">${t('billMonthly')}</button><button data-bill="year">${t('billYearly')} <em>${esc(t('yearSave').replace('{n}', free))}</em></button></div>` : ''}
    </div>
    <div class="plans" id="plancards"></div>
    <section><h2>${t('plansPayTitle')}</h2>
      <div class="paybadges">${methods.map((m) => `<span class="paychip">${payBadge(m[0])}${t(m[1])}</span>`).join('')}</div>
      <div class="paynote">${ICONS.check}<b>${t('plansPayNote')}</b></div></section>
    <div class="card planstrip">${esc(t('famPlans'))}</div>
    ${CONFIG.FAMILY_DISCOUNT > 0 ? `<div class="card planstrip">${esc(t('familyLine').replace('{n}', CONFIG.FAMILY_DISCOUNT))}</div>` : ''}
    <section class="faq"><h2>${t('planQTitle')}</h2>
      ${[1, 2, 3, 4, 5].map((i) => `<details><summary>${t('pq' + i)}</summary><p>${t('pa' + i)}</p></details>`).join('')}</section>
    ${wa ? `<p class="center"><a class="btn" href="${wa}" target="_blank" rel="noopener">${t('askWa')}</a></p>` : ''}
    ${staff ? '' : `<p class="center"><a class="btn primary" href="${session ? '/pay' : '/signup'}">${session ? t('payTitle') : t('choosePlan')}</a></p>`}`;
  $$('[data-bill]').forEach((b) => { b.onclick = () => { bill = b.dataset.bill; store.set('planbill', bill); draw(); }; });
  draw();
}

async function viewPay() {
  if (!session) { location.assign('/login'); return; }
  if (isTeacher()) { location.replace('/review'); return; }
  const app = $('#app');
  await loadSub();
  const { data: reqs } = await db.from('payment_requests').select('*').eq('student_id', session.user.id).order('created_at', { ascending: false }).limit(10);
  const waiting = (reqs || []).some((r) => r.status === 'pending');
  const P = CONFIG.PAY, active = hasAccess() && subKnown && sub;
  const yearly = !!(CONFIG.YEARLY_MONTHS && CONFIG.YEARLY_MONTHS < 12);
  const line = (k, v) => (v ? `<div class="pline"><span>${t(k)}</span><b><bdi>${esc(v)}</bdi></b><button type="button" class="cpy" data-copy="${esc(v)}">${t('copy')}</button></div>` : '');
  const methods = [
    ['bank', 'mBank', 'tabBank', line('bankHolder', P.bankHolder) + line('bankName', P.bankName) + line('bankRib', P.bankRib)],
    ['paypal', 'mPaypal', 'tabPaypal', P.paypal ? `<a class="btn small" href="${esc(P.paypal)}" target="_blank" rel="noopener">${t('payOpenPaypal')}</a>` : ''],
    ['wu', 'mWu', 'tabWu', line('wuName', P.wuName) + line('wuCity', P.wuCity)],
    ['remitly', 'mRemitly', 'tabRemitly', P.remitly ? `<p class="small" style="margin:0 0 .5rem">${t('remitlyNote')}</p>` + line('wuName', P.wuName) + line('wuCity', P.wuCity) + line('wuPhone', P.phone) : ''],
  ];
  const qpay = new URLSearchParams(location.search);
  const wantPlan = qpay.get('plan') === 'gold' ? 'gold' : 'silver', wantYear = qpay.get('term') === 'year' && yearly;
  const planCard = (k) => `<label class="card plan"><input type="radio" name="plan" value="${k}" ${k === wantPlan ? 'checked' : ''}>
      <h3>${t(k)}</h3><div class="price"><bdi>$${CONFIG.PLANS[k].usd}</bdi></div><div class="muted small">${t('perMonth')}</div><p>${t(k + 'Text')}</p></label>`;
  const stText = { pending: t('payWait'), confirmed: t('payOk'), rejected: t('payNo') };
  let days = 0;
  if (active) { days = Math.max(0, Math.ceil((new Date(sub.paid_until + 'T23:59:59') - new Date()) / 86400000)); }
  const statusCard = active
    ? `<div class="card paystatus on"><div class="stline"><b>${t(sub.plan)}</b><span>${esc(t('payActive').replace('{d}', fmtDate(sub.paid_until)))}</span></div>
        <div class="daybar"><i style="width:${Math.min(100, Math.round(days / 30 * 100))}%"></i></div>
        <div class="small">${esc(t('daysLeft').replace('{n}', days))} \u00b7 ${t('payRenewNote')}</div></div>`
    : `<div class="card paystatus off">${t('payNone')}</div>`;
  const step = (n, key) => `<h2 class="stephead"><span class="gnum">${n}</span>${t(key)}</h2>`;
  let curM = 'bank';
  app.innerHTML = `
    <h1>${t('payTitle')}</h1>
    ${family.length > 1 ? `<div class="card famfor"><b>${esc(t('famFor').replace('{name}', (profile && profile.full_name) || ''))}</b> <a href="/who">${t('famSwitch')}</a></div>` : ''}
    ${statusCard}
    ${active ? `<details class="renewbox"><summary>${t('payRenewOpen')}</summary>` : ''}
    ${step(1, 'payStep1')}
    <div class="plans">${['silver', 'gold'].map(planCard).join('')}</div>
    ${yearly ? `<div class="card payterm"><label for="pterm">${t('payTerm')}</label>
      <select id="pterm"><option value="month">${t('billMonthly')}</option><option value="year" ${wantYear ? 'selected' : ''}>${t('billYearly')} (${esc(t('yearSave').replace('{n}', 12 - CONFIG.YEARLY_MONTHS))})</option></select></div>` : ''}
    ${step(2, 'payStep2')}
    <div class="mtabs" role="tablist">${methods.map((m) => `<button type="button" class="mtab" role="tab" data-m="${m[0]}"><span class="mbg">${payBadge(m[0])}</span><span>${t(m[2])}</span></button>`).join('')}</div>
    <div class="card mpanel" id="mpanel"></div>
    ${P.whatsapp ? `<p><a href="https://wa.me/${esc(P.whatsapp.replace(/[^0-9]/g, ''))}" target="_blank" rel="noopener">${t('payContact')}</a></p>` : ''}
    ${step(3, 'payStep3')}
    <div class="card"><p class="muted" style="margin-top:0">${t('payAfter')}</p>
      ${waiting ? `<div class="msg ok">${t(_paySent ? 'payThanks' : 'payOnlyOne')}</div>` : `
      <p class="small" style="margin:.2rem 0 .6rem">${t('payMethodIs')}: <b id="pmname"></b></p>
      <label for="pref">${t('payRef')}</label><input id="pref" maxlength="80">
      <label for="pproof">${t('proofLabel')}</label>
      <div class="filepick"><label class="filebtn" for="pproof">${t('proofChoose')}</label><span class="small muted" id="pproofname">${t('proofNone')}</span>
        <input id="pproof" class="srfile" type="file" accept="image/*"></div><p class="small muted" style="margin:.3rem 0 0">${t('proofHint')}</p>
      <p><button class="primary" id="paydone">${t('payDone')}</button></p><div id="paymsg"></div>`}
    </div>
    ${active ? '</details>' : ''}
    ${(reqs || []).length ? `<h3>${t('payHistory')}</h3>${reqs.map((r) => `<div class="card row"><b class="grow">${t(r.plan)} \u00b7 ${fmtDate(r.created_at)}</b><span class="badge ${r.status}">${stText[r.status]}</span></div>`).join('')}` : ''}`;
  const amount = () => {
    const k = ($('input[name=plan]:checked') || {}).value || 'silver', m = $('#pterm') && $('#pterm').value === 'year' ? CONFIG.YEARLY_MONTHS : 1, p = CONFIG.PLANS[k];
    return curM === 'bank' ? `${p.mad * m} MAD` : `$${p.usd * m}`;
  };
  const drawPanel = () => {
    const m = methods.find((x) => x[0] === curM);
    $$('.mtab').forEach((b) => { const on = b.dataset.m === curM; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    $('#mpanel').innerHTML = `<div class="sendamt"><span>${t('payToSend')}</span><b><bdi>${esc(amount())}</bdi></b></div>
      <h3 style="margin:.2rem 0 .6rem">${t(m[1])}</h3>${m[3] || `<p class="muted small">\u2014</p>`}
      <p class="small muted" style="margin:.8rem 0 0">${t('payNameTip')}</p>`;
    if ($('#pmname')) $('#pmname').textContent = t(m[1]);
    $$('.cpy').forEach((b) => {
      b.onclick = async () => {
        try { await navigator.clipboard.writeText(b.dataset.copy); const o = b.textContent; b.textContent = t('copied'); b.classList.add('done'); setTimeout(() => { b.textContent = o; b.classList.remove('done'); }, 1400); } catch (e) { /* ignore */ }
      };
    });
  };
  $$('.mtab').forEach((b) => { b.onclick = () => { curM = b.dataset.m; drawPanel(); }; });
  $$('input[name=plan]').forEach((r) => { r.onchange = drawPanel; });
  if ($('#pterm')) $('#pterm').onchange = drawPanel;
  drawPanel();
  if ($('#pproof')) $('#pproof').onchange = () => { const f = $('#pproof').files[0]; $('#pproofname').textContent = f ? f.name : t('proofNone'); };
  if ($('#paydone')) $('#paydone').onclick = async () => {
    const pf = $('#pproof') && $('#pproof').files[0];
    if (!pf) { $('#paymsg').innerHTML = `<div class="msg err">${t('proofReq')}</div>`; return; }
    $('#paydone').disabled = true;
    let proof = null;
    if (pf) {
      try {
        const bmp = await createImageBitmap(pf), sc = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
        const cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * sc); cv.height = Math.round(bmp.height * sc);
        cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
        const blob = await new Promise((res) => cv.toBlob(res, 'image/jpeg', 0.82));
        const path = `${session.user.id}/${Date.now()}.jpg`;
        const up = await db.storage.from('proofs').upload(path, blob, { contentType: 'image/jpeg' });
        if (up.error) throw up.error;
        proof = path;
      } catch (e) { console.error(e); $('#paydone').disabled = false; $('#paymsg').innerHTML = `<div class="msg err">${t('proofErr')}</div>`; return; }
    }
    const { error } = await db.from('payment_requests').insert({ proof_path: proof,
      plan: ($('input[name=plan]:checked') || {}).value || 'silver', method: curM, reference: (($('#pterm') && $('#pterm').value === 'year' ? '[yearly] ' : '') + $('#pref').value.trim()).trim() || null });
    if (error) { console.error(error); $('#paydone').disabled = false; $('#paymsg').innerHTML = `<div class="msg err">${t('errGeneric')}</div>`; return; }
    _paySent = true;
    viewPay();
  };
}

function viewGuide() {
  if (!session || !isTeacher()) { location.replace('/'); return; }
  const secs = [1, 2, 3, 10, 4, 5, 6, 7, 13, 8, 11, 12, 9].map((k, i) => `<section class="card guidecard"><h3><span class="gnum">${i + 1}</span>${t('gh' + k)}</h3><p>${t('gp' + k)}</p></section>`).join('');
  $('#app').innerHTML = `<h1>${t('guideTitle')}</h1><p class="muted">${t('guideIntro')}</p>${secs}`;
}

/* ---- teacher: free call times, and who booked them ---- */
async function viewCallTimes() {
  const app = $('#app');
  const ask = (c) => db.from('call_slots').select(c).gt('starts_at', new Date(Date.now() - 24 * 3600000).toISOString()).order('starts_at');
  let { data: sl, error } = await ask('id,starts_at,student_id,booked_at,kind');
  if (error) ({ data: sl, error } = await ask('id,starts_at,student_id,booked_at'));   // before add-call-checks.sql
  if (error) { app.innerHTML = `<div class="card center muted">${t('ctMissing')}</div>`; return; }
  const ids = [...new Set((sl || []).filter((x) => x.student_id).map((x) => x.student_id))];
  const nm = {};
  if (ids.length) { const pr = await db.from('profiles').select('id,full_name').in('id', ids); ((pr && pr.data) || []).forEach((p) => { nm[p.id] = p.full_name; }); }
  const st = await db.from('app_settings').select('value').eq('key', 'call_link').maybeSingle();
  const link = (st && st.data && st.data.value) || '';
  try { localStorage.setItem(bookKey(), new Date().toISOString()); } catch (e) { /* ignore */ }
  if (todo.call) { todo.call = 0; renderHeader(); }
  const day = (iso) => new Date(iso).toLocaleDateString(lang === 'ar' ? 'ar-u-nu-latn' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const hm = (iso) => new Date(iso).toLocaleTimeString(lang === 'ar' ? 'ar-u-nu-latn' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
  const groups = {};
  (sl || []).filter((x) => x.student_id || new Date(x.starts_at).getTime() > Date.now() - 3600000).forEach((x) => { (groups[day(x.starts_at)] = groups[day(x.starts_at)] || []).push(x); });
  const today = new Date().toISOString().slice(0, 10);
  app.innerHTML = `<div class="sectionhead"><h1>${t('navCallTimes')}</h1></div>
    <section class="card"><h3>${t('ctZoom')}</h3><p class="muted small">${t('ctZoomHelp')}</p>
      <div class="row"><input id="ctlink" type="url" class="grow" placeholder="https://" value="${esc(link)}"><button class="primary" id="ctlinksave">${t('ctSave')}</button></div></section>
    <section class="card"><h3>${t('ctAddHead')}</h3><p class="muted small">${t('ctAddHelp')}</p>
      <form id="ctform" class="ctform">
        <label>${t('ctDate')}<input type="date" id="ctd" min="${today}" required></label>
        <label>${t('ctFrom')}<input type="time" id="ctf" value="17:00" required></label>
        <label>${t('ctTo')}<input type="time" id="ctt" value="19:00" required></label>
        <label>${t('ctWeeks')}<input type="number" id="ctw" min="1" max="12" value="1"></label>
        <button class="primary">${t('ctAdd')}</button></form><div id="ctmsg"></div></section>
    <section class="card"><h3>${t('ctList')}</h3>
      ${(sl || []).length ? Object.keys(groups).map((d) => `<div class="ctday"><b>${esc(d)}</b>
        <div class="ctslots">${groups[d].map((x) => `<span class="ctslot ${x.student_id ? 'booked' : ''}"><b>${hm(x.starts_at)}</b>
          <small>${x.student_id ? esc(t('ctBookedBy').replace('{n}', nm[x.student_id] || '\u2014')) : t('ctOpen')}${x.kind === 'placement' && x.student_id ? ` \u00b7 ${t('ctCheck')}` : ''}</small>
          ${x.student_id ? `<a class="small" href="/session/${x.student_id}">${t('ctOpenMap')}</a>` : ''}
          ${x.student_id ? `<button class="chipbtn" data-slotdone="${x.id}" data-kind="${esc(x.kind || '')}" data-sid="${x.student_id}">${t('callDone')}</button>` : ''}
          <button class="xbtn" data-slotdel="${x.id}" data-kind="${esc(x.kind || '')}" data-sid="${x.student_id || ''}" aria-label="${esc(t('ctDel'))}" title="${esc(t('ctDel'))}">\u00d7</button></span>`).join('')}</div></div>`).join('') : `<p class="muted">${t('ctNone')}</p>`}
    </section>`;
  $('#ctlinksave').onclick = async () => {
    const v = $('#ctlink').value.trim();
    if (v && !/^https:\/\//i.test(v)) { alert(t('ctLinkBad')); return; }
    const { error: e1 } = await db.from('app_settings').upsert({ key: 'call_link', value: v });
    if (e1) { console.error(e1); alert(t('errGeneric')); return; }
    $('#ctlinksave').textContent = t('profSaved'); setTimeout(() => { $('#ctlinksave').textContent = t('ctSave'); }, 1500);
  };
  $('#ctform').onsubmit = async (e) => {
    e.preventDefault();
    const d = $('#ctd').value, f = $('#ctf').value, to = $('#ctt').value, weeks = Math.max(1, Math.min(12, parseInt($('#ctw').value, 10) || 1));
    const start = new Date(`${d}T${f}`), end = new Date(`${d}T${to}`);
    if (!d || isNaN(start) || isNaN(end) || end <= start) { $('#ctmsg').innerHTML = `<div class="msg err">${t('ctBad')}</div>`; return; }
    const rows = [];
    for (let w = 0; w < weeks; w++) for (let m = start.getTime(); m + 30 * 60000 <= end.getTime(); m += 30 * 60000) rows.push({ starts_at: new Date(m + w * 7 * DAY).toISOString() });
    const { error: e2 } = await db.from('call_slots').upsert(rows, { onConflict: 'starts_at', ignoreDuplicates: true });
    if (e2) { console.error(e2); alert(t('errGeneric')); return; }
    viewCallTimes();
  };
  $$('[data-slotdone]').forEach((b) => {
    b.onclick = async () => {
      b.disabled = true;
      const pl = b.dataset.kind === 'placement';   // the check call is included: no Gold call is used up
      const { error: e4 } = pl ? await db.from('placement_calls').update({ done: true }).eq('student_id', b.dataset.sid)
        : await db.from('call_log').insert({ student_id: b.dataset.sid, delta: -1, reason: 'call done' });
      if (e4) { console.error(e4); alert(t('errGeneric')); b.disabled = false; return; }
      if (!pl) await db.from('subscriptions').update({ next_call: null }).eq('student_id', b.dataset.sid);
      await db.from('call_slots').delete().eq('id', b.dataset.slotdone);
      viewCallTimes();
    };
  });
  $$('[data-slotdel]').forEach((b) => {
    b.onclick = async () => {
      if (b.dataset.sid && !confirm(t('ctConfirmDel'))) return;
      const pl = b.dataset.kind === 'placement';
      if (b.dataset.sid && !pl) await db.from('subscriptions').update({ next_call: null }).eq('student_id', b.dataset.sid);
      const { error: e3 } = await db.from('call_slots').delete().eq('id', b.dataset.slotdel);
      if (e3) { console.error(e3); alert(t('errGeneric')); return; }
      if (pl) await db.from('placement_calls').delete().eq('student_id', b.dataset.sid);   // the student can book again
      viewCallTimes();
    };
  });
}

const fmtCall = (iso) => new Date(iso).toLocaleString(lang === 'ar' ? 'ar-u-nu-latn' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });

/* countdown: disables a button, shows the seconds left, and enables it again at zero */
function cooldown(btn, msgEl, secs) {
  const lab = btn.querySelector('.btxt') || btn, label = lab.textContent;
  const end = Date.now() + Math.max(1, Math.min(300, Math.round(secs) || 60)) * 1000;   // a real end time, so it stays right when the phone sleeps
  btn.disabled = true;
  const tick = () => {
    if (!document.body.contains(btn)) return;
    const n = Math.ceil((end - Date.now()) / 1000);
    if (n <= 0) { btn.disabled = false; lab.textContent = label; if (msgEl) msgEl.innerHTML = ''; return; }
    const txt = t('waitCount').replace('{n}', n);
    if (msgEl) msgEl.innerHTML = `<div class="msg err">${esc(txt)}</div>`;
    lab.textContent = `${label} (${n})`;
    setTimeout(tick, 500);
  };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
  tick();
}
const waitSecs = (m) => { const x = /(\d+)\s*second/i.exec(m || ''); return x ? +x[1] : 60; };
let _slotsCache = [];
let _paySent = false;
async function bookingHtml(left, nc, wa) {
  let slots = [];
  try {
    const ask = (c) => db.from('call_slots').select(c).gt('starts_at', new Date().toISOString()).order('starts_at');
    let r = await ask('id,starts_at,student_id,kind');
    if (r.error) r = await ask('id,starts_at,student_id');   // before add-call-checks.sql
    if (r.error) return '';
    slots = r.data || [];
  } catch (e) { return ''; }
  _slotsCache = slots;
  const mine = slots.find((x) => x.student_id === session.user.id);
  const loc = lang === 'ar' ? 'ar-u-nu-latn' : 'en-GB';
  if (mine && mine.kind === 'placement') return `<section class="card bookedcard"><h3>${t('knYours')}</h3><p class="nctime">${esc(fmtCall(mine.starts_at))}</p><a class="btn small primary" href="/known">${t('khSee')}</a></section>`;
  if (mine) {
    const late = new Date(mine.starts_at).getTime() - Date.now() < 12 * 3600000;
    return `<section class="card bookedcard"><h3>${t('bkYours')}</h3>
      <p class="nctime">${esc(fmtCall(mine.starts_at))}</p>
      <p class="muted small">${t('bkZoomNote')}</p>
      <div class="row"><button class="primary" id="bkjoin">${t('bkJoin')}</button>
      ${late ? '' : `<button class="danger" id="bkcancel" data-id="${mine.id}">${t('bkCancel')}</button>`}</div>
      ${late ? `<p class="muted small">${t('bkLate')}</p>` : ''}<div id="bkmsg"></div></section>`;
  }
  if (!left) return `<section class="card"><h3>${t('bkHead')}</h3><p class="muted">${t('bkNoCalls')}</p></section>`;
  const open = slots.filter((x) => !x.student_id && new Date(x.starts_at).getTime() > Date.now() + 2 * 3600000);
  const groups = {};
  open.forEach((x) => { const k = new Date(x.starts_at).toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long' }); (groups[k] = groups[k] || []).push(x); });
  return `<section class="card"><h3>${t('bkHead')}</h3><p class="muted small">${t('bkHelp')}</p>
    ${open.length ? Object.keys(groups).map((d) => `<div class="ctday"><b>${esc(d)}</b><div class="ctslots">${groups[d].map((x) => `<button class="slotbtn" data-book="${x.id}" data-at="${x.starts_at}">${new Date(x.starts_at).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' })}</button>`).join('')}</div></div>`).join('') : `<p class="muted">${t('bkNone')}</p>`}
    ${wa ? `<p class="small"><a class="btn small ghost" href="${wa}" target="_blank" rel="noopener">${t('callsBook')}</a></p>` : ''}
    <div id="bkmsg"></div></section>`;
}
function wireBooking() {
  $$('[data-book]').forEach((b) => {
    b.onclick = async () => {
      if (!confirm(t('bkConfirm').replace('{t}', fmtCall(b.dataset.at)))) return;
      $$('[data-book]').forEach((x) => (x.disabled = true));
      const { data, error } = await db.rpc('book_call', { p_slot: b.dataset.book });
      if (error || !data) { $('#bkmsg').innerHTML = `<div class="msg err">${t('bkTaken')}</div>`; setTimeout(viewCalls, 1800); return; }
      viewCalls();
    };
  });
  if ($('#bkcancel')) $('#bkcancel').onclick = async () => {
    if (!confirm(t('bkCancelConfirm'))) return;
    const { data, error } = await db.rpc('cancel_call', { p_slot: $('#bkcancel').dataset.id });
    if (error || !data) { $('#bkmsg').innerHTML = `<div class="msg err">${t('bkLate')}</div>`; return; }
    await loadSub();
    viewCalls();
  };
  if ($('#bkjoin')) $('#bkjoin').onclick = async () => {
    const { data } = await db.rpc('get_call_link');
    if (data && /^https:\/\//i.test(data)) window.open(data, '_blank', 'noopener');
    else $('#bkmsg').innerHTML = `<div class="msg err">${t('bkNoLink')}</div>`;
  };
}

async function viewCalls() {
  const app = $('#app');
  await loadSub();
  if (!sub || sub.plan !== 'gold' || !hasAccess()) { location.replace('/'); return; }
  const { data, error } = await db.from('call_log').select('delta,created_at').eq('student_id', session.user.id).order('created_at', { ascending: false });
  if (error) throw error;
  const rows = data || [];
  const left = Math.max(0, rows.reduce((a, x) => a + x.delta, 0));
  const since = new Date(sub.paid_until).getTime() - 30 * DAY;
  const used = Math.min(8, rows.filter((x) => x.delta < 0 && new Date(x.created_at).getTime() >= since).reduce((a, x) => a - x.delta, 0));
  const dots = Array.from({ length: Math.min(left, 12) }, () => '<i class="cdot on"></i>').join('') + Array.from({ length: used }, () => '<i class="cdot"></i>').join('');
  const wa = CONFIG.PAY.whatsapp ? `https://wa.me/${CONFIG.PAY.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(t('callsMsg'))}` : '';
  const nc = sub.next_call && new Date(sub.next_call) > new Date() ? sub.next_call : '';
  try { localStorage.setItem(callKey(), nc || ''); } catch (e) { /* ignore */ }
  if (myCallNew) { myCallNew = 0; _shownCall = 0; renderHeader(); }
  const bk = await bookingHtml(left, nc, wa);
  const booked = _slotsCache.some((x) => x.student_id === session.user.id);
  app.innerHTML = `<section class="card callspage goldedge">
      <div class="callshead"><i class="ico ic-headset">${ICONS.headset}</i><h1>${t('navCalls')}</h1><em class="plantag">${t('gold')}</em></div>
      <div class="callsbig"><b class="${left ? '' : 'none'}">${left}</b><span>${esc(t('callsRemain'))}</span></div>
      <div class="cdots" aria-hidden="true">${dots}</div>
      <p class="muted small">${left ? t('callsHelp') : t('callsNone')}</p>
    </section>
    ${bk}
    ${nc && !booked ? `<section class="card nextcallcard set"><h3>${t('callsNext')}</h3><p class="nctime">${esc(fmtCall(nc))}</p>
      ${wa ? `<a class="btn small" href="${wa}" target="_blank" rel="noopener">${t('callsBook')}</a>` : ''}</section>` : ''}
    <section class="card callhist"><h3>${t('callsHistory')}</h3>
      ${rows.length ? rows.map((x) => `<div class="hrow"><i class="hdot ${x.delta < 0 ? 'used' : 'add'}"></i><span class="grow">${esc(x.delta < 0 ? t('callsUsed') : t('callsAdded').replace('{n}', x.delta))}</span><small class="muted">${fmtDate(x.created_at)}</small></div>`).join('') : `<p class="muted">${t('callsNoHist')}</p>`}
    </section>`;
  wireBooking();
}

async function callsCard() {
  if (!session || isTeacher()) return '';
  if (!subKnown) await loadSub();
  if (!sub || sub.plan !== 'gold' || !hasAccess()) return '';
  const { data, error } = await db.from('call_log').select('delta,created_at').eq('student_id', session.user.id);
  if (error) return '';
  const left = Math.max(0, (data || []).reduce((a, x) => a + x.delta, 0));
  const since = new Date(sub.paid_until).getTime() - 30 * DAY;
  const used = Math.min(8, (data || []).filter((x) => x.delta < 0 && new Date(x.created_at).getTime() >= since).reduce((a, x) => a - x.delta, 0));
  const dots = Array.from({ length: Math.min(left, 12) }, () => '<i class="cdot on"></i>').join('') + Array.from({ length: used }, () => '<i class="cdot"></i>').join('');
  const wa = CONFIG.PAY.whatsapp ? `https://wa.me/${CONFIG.PAY.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(t('callsMsg'))}` : '';
  return `<section class="card callscard"><div class="callshead"><i class="ico ic-headset">${ICONS.headset}</i><h3>${t('callsTitle')}</h3>
    <b class="callsleft ${left ? '' : 'none'}">${esc(t('callsLeft').replace('{n}', left))}</b></div>
    <div class="cdots" aria-hidden="true">${dots}</div>
    <p class="muted small">${left ? t('callsHelp') : t('callsNone')}</p>
    ${sub.next_call && new Date(sub.next_call) > new Date() ? `<p class="nctime small"><b>${t('callsNext')}:</b> ${esc(fmtCall(sub.next_call))}</p>` : ''}
    <div class="row"><a class="btn small primary" href="/calls">${sub.next_call && new Date(sub.next_call) > new Date() ? t('navCalls') : t('bkHead')}</a>${wa && left ? `<a class="btn small ghost" href="${wa}" target="_blank" rel="noopener">${t('callsBook')}</a>` : ''}</div></section>`;
}

const GENTLE = [
  { en: 'The Quran is a journey, not a race. Every ayah counts, so go at your own pace.', ar: 'حفظ القرآن رحلة لا سباق. كل آية لها قيمتها، فسِر بالسرعة التي تناسبك.' },
  { en: 'The most beloved deeds to Allah are the most consistent, even if small.', ar: 'أحبّ الأعمال إلى الله أدومها وإن قلّ.', src: { en: 'Narrated by al-Bukhari and Muslim', ar: 'متفق عليه' } },
  { en: 'Mistakes are part of learning. Your teacher is here to help you, not to judge you.', ar: 'الخطأ جزء من التعلّم. معلّمك هنا ليساعدك لا ليحاسبك.' },
  { en: 'Even one ayah today is progress. Be patient with yourself.', ar: 'حتى آية واحدة اليوم تُعدّ تقدّمًا. ارفق بنفسك.' },
  { en: 'Memorizing is a conversation with the Quran. Come back to it often, and gently.', ar: 'الحفظ صحبة للقرآن. عُد إليه كثيرًا، وعلى مهل.' },
];
function gentleBanner() {
  const day = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / DAY);
  const m = GENTLE[day % GENTLE.length];
  return `<aside class="gentle" aria-label="${esc(t('gentleLabel'))}"><i class="ico ic-leaf">${ICONS.leaf}</i>
    <div><p class="gtext">${esc(m[lang])}</p>${m.src ? `<small>${esc(m.src[lang])}</small>` : ''}</div></aside>`;
}

let homeS = { streak: 0, sent: 0, appr: 0, waiting: 0 };
async function homeStats() {
  const out = { streak: 0, sent: 0, appr: 0, waiting: 0 };
  try {
    const since = new Date(Date.now() - 90 * DAY).toISOString();
    const { data } = await db.from('recordings').select('created_at,status').eq('student_id', session.user.id).gte('created_at', since);
    const rows = data || [];
    const key = (d) => { const x = new Date(d); return x.getFullYear() + '-' + (x.getMonth() + 1) + '-' + x.getDate(); };
    const days = new Set(rows.map((r) => key(r.created_at)));
    const now = new Date();
    let d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (!days.has(key(d))) d = new Date(d.getTime() - DAY);          // today not done yet: the streak is still alive
    while (days.has(key(d))) { out.streak++; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1); }
    const wk = Date.now() - 7 * DAY;
    rows.forEach((r) => {
      if (r.status === 'pending') out.waiting++;
      if (new Date(r.created_at).getTime() >= wk) { out.sent++; if (r.status === 'approved') out.appr++; }
    });
  } catch (e) { /* ignore */ }
  return out;
}

/* the short video for visitors. Nothing is downloaded before the person presses play, only the picture */
function homeVideo() {
  if (session) return '';
  return `<section class="card orn hvid"><div class="hvid-text"><h2>${t('hvTitle')}</h2><p class="muted">${t('hvText')}</p><p><a class="btn primary" href="/signup">${t('signup')}</a></p></div>
    <div class="hvid-box"><video id="hvid" src="/huffaz-video.mp4" poster="/huffaz-video.jpg" preload="none" playsinline width="720" height="1280" aria-label="${esc(t('hvTitle'))}"></video>
      <button id="hvplay" aria-label="${esc(t('hvPlay'))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button></div></section>`;
}
function wireHomeVideo() {
  const v = $('#hvid'), b = $('#hvplay');
  if (!v) return;
  b.onclick = () => { b.hidden = true; v.controls = true; v.focus(); const p = v.play(); if (p) p.catch(() => { if (v.paused) b.hidden = false; }); };
  v.onended = () => { v.controls = false; v.load(); b.hidden = false; };   // back to the picture, ready to play again
}

async function viewHome() {
  const app = $('#app');
  const student = session && !isTeacher();
  let callsHtml = '', knownHtml = '';
  if (student) [callsHtml, knownHtml, homeS] = await Promise.all([callsCard(), knownCard(), homeStats(), loadMyGoals()]);
  const dash = '';   // the "Latest from your teacher" card was removed from the student home page
  let pending = 0;
  if (session && isTeacher()) {
    try { const { data } = await db.from('recordings').select('id').eq('status', 'pending'); pending = (data || []).length; } catch (e) { /* ignore */ }
  }
  app.innerHTML = `
    ${knownHtml}
    ${homeHero(dash, pending)}
    ${session ? '<div id="phonehome"></div>' : ''}
    ${callsHtml}
    ${homeVideo()}
    ${homeWhy()}
    ${homeFeatures()}
    ${homePricing()}
    ${homeFaq()}
    ${homeCta()}`;
  if ($('#gopay')) $('#gopay').addEventListener('click', () => { reviewTab = 'payments'; });
  wireKnownCard();
  wireHomeVideo();
  fillPhone();
  if (student) checkCelebrate();
  if (location.hash.length > 1) setTimeout(() => scrollToId(location.hash.slice(1)), 60);   // e.g. /#faq
}

const hizbOf = (sn, an) => { let j = 1; HIZB_START.forEach((x, i) => { if (x[0] < sn || (x[0] === sn && x[1] <= an)) j = i + 1; }); return j; };
function juzProgress() {   // despite the name, this now measures each of the 60 hizbs
  const out = [];
  for (let j = 1; j <= 60; j++) {
    const st = HIZB_START[j - 1], nx = HIZB_START[j] || [114, 7];
    let total = 0, got = 0;
    for (let sn = st[0]; sn <= Math.min(nx[0], 114); sn++) {
      const a = sn === st[0] ? st[1] : 1, b = sn === nx[0] ? nx[1] - 1 : ayahCount(sn);
      for (let k = a; k <= b; k++) { total++; if (covered[sn] && covered[sn].has(k)) got++; }
    }
    out.push({ j, total, got, pct: total ? Math.floor(got / total * 100) : 0, exact: total ? got / total * 100 : 0 });
  }
  return out;
}

const nextOf = (steps) => steps.find((x) => x.state === 'prog') || steps.find((x) => x.state !== 'done') || null;

function stile(st, extra = '', isNext = false, locked = false, i = 0) {
  const label = st.state === 'done' ? t('stMemorized') : st.state === 'prog' ? t('stAlmost') : '';
  const style = `style="--i:${Math.min(i, 14)}"`;
  if (locked) return `<div class="stile rv locked" ${style} aria-disabled="true" title="${esc(t('tgLockTip'))}"><span class="stmain">
      <span class="sicon2">${ICONS.lock}</span><b>${esc(stepTitle(st))}</b>
      ${stepSub(st)}</span></div>`;
  return `<div class="stile rv ${st.state} ${isNext ? 'next' : ''}" ${style}><a class="stmain" href="${stepLink(st)}">
      <span class="sicon2">${st.state === 'done' ? ICONS.check : st.state === 'prog' ? ICONS.wave : ICONS.book}</span>
      <b>${esc(stepTitle(st))}</b>
      ${stepSub(st)}
      ${isNext ? `<em class="nexttag">${esc(t(st.state === 'prog' ? 'tgContinue' : 'tgNext'))}</em>` : label ? `<small class="stlabel">${esc(label)}</small>` : ''}
      ${st.fix ? `<small class="stfix">${esc(t('fxN').replace('{n}', st.fix))}</small>` : ''}
    </a>${extra}</div>`;
}

// tiles slide in as they scroll into view; locked tiles shake when tapped
function wireTiles() {
  const tiles = $$('.stile.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.1 });
    tiles.forEach((x) => io.observe(x));
    // tiles inside a closed <details> become visible when it opens
    $$('details.tgoal').forEach((d) => d.addEventListener('toggle', () => { if (d.open) d.querySelectorAll('.stile.rv').forEach((x) => io.observe(x)); }));
  } else tiles.forEach((x) => x.classList.add('in'));
  $$('.stile.locked').forEach((x) => { x.onclick = () => { x.classList.remove('shake'); void x.offsetWidth; x.classList.add('shake'); }; });
}

/* ---------------- goals stored in the database + the teacher's goals builder ---------------- */
let goalsBuiltin = null, goalsDbAt = 0, goalsDbState = 'builtin', goalRows = [], journeyRows = [], journeysState = 'missing';
async function loadGoalsDb(force) {
  if (!goalsBuiltin) goalsBuiltin = JSON.parse(JSON.stringify(CONFIG.GOALS));
  if (!force && Date.now() - goalsDbAt < 30000) return;
  try {
    const [{ data, error }, jr] = await Promise.all([db.from('goal_sets').select('*').order('position').order('created_at'),
      db.from('goal_journeys').select('*').order('position').order('created_at')]);
    if (error) throw error;   // optional until add-journeys.sql is run
    journeysState = jr.error ? 'missing' : 'ok';
    journeyRows = jr.error ? [] : (jr.data || []);
    const jpos = new Map(journeyRows.map((j, k) => [j.id, k]));
    // stages that are in no journey come first, then the journeys in order; inside each, the stage order
    goalRows = (data || []).map((r, k) => ({ r, k })).sort((p, q) => ((jpos.has(p.r.journey_id) ? jpos.get(p.r.journey_id) : -1) - (jpos.has(q.r.journey_id) ? jpos.get(q.r.journey_id) : -1)) || p.k - q.k).map((x) => x.r);
    goalsDbState = goalRows.length ? 'db' : 'empty';
    CONFIG.GOALS = goalRows.length ? goalRows.map((r, i) => {
      const auto = gbAutoEn(r.title_en);   // a name like "Goal 3" follows the stage's place in the path
      return { id: r.id, jid: jpos.has(r.journey_id) ? r.journey_id : null, en: auto ? `Stage ${i + 1}` : r.title_en, ar: auto || gbAutoAr(r.title_ar) ? `المرحلة ${i + 1}` : r.title_ar, steps: r.steps || [] };
    }) : goalsBuiltin;
  } catch (e) {
    goalsDbState = 'missing'; goalRows = []; journeyRows = []; journeysState = 'missing'; CONFIG.GOALS = goalsBuiltin;
  }
  goalsDbAt = Date.now();
}

const gb = { id: null };
// stages named "Goal 3", "Stage 3" and so on follow their position, in both languages
const gbAutoEn = (s) => /^\s*(goal|stage)\s*\d+\s*$/i.test(s || '');
const jnAutoEn = (s) => /^\s*journey\s*\d+\s*$/i.test(s || '');
const jnAutoAr = (s) => /^\s*(الرحلة|رحلة)\s*\d+\s*$/.test(s || '');
const jnTitle = (j, i) => (lang === 'ar'
  ? (jnAutoEn(j.title_en) || jnAutoAr(j.title_ar) || !j.title_ar ? `الرحلة ${i + 1}` : j.title_ar)
  : (jnAutoEn(j.title_en) || jnAutoAr(j.title_ar) || !j.title_en ? `Journey ${i + 1}` : j.title_en));
const jnIndex = (jid) => journeyRows.findIndex((j) => j.id === jid);
const jnName = (jid) => { const k = jnIndex(jid); return k < 0 ? '' : jnTitle(journeyRows[k], k); };
const gbAutoAr = (s) => /^\s*(الهدف|هدف|المرحلة|مرحلة)\s*\d+\s*$/.test(s || '');
async function gbRenumber() {
  let changed = false;
  for (let i = 0; i < goalRows.length; i++) {
    const r = goalRows[i], patch = {}, en = `Stage ${i + 1}`, ar = `المرحلة ${i + 1}`;
    if (gbAutoEn(r.title_en)) { if (r.title_en !== en) patch.title_en = en; if (r.title_ar !== ar) patch.title_ar = ar; }
    else if (gbAutoAr(r.title_ar) && r.title_ar !== ar) patch.title_ar = ar;
    if (!Object.keys(patch).length) continue;
    const { error } = await db.from('goal_sets').update(patch).eq('id', r.id);
    if (error) { console.error(error); return; }
    changed = true;
  }
  for (let i = 0; i < journeyRows.length; i++) {
    const j = journeyRows[i], patch = {}, en = `Journey ${i + 1}`, ar = `الرحلة ${i + 1}`;
    if (jnAutoEn(j.title_en) || jnAutoAr(j.title_ar)) { if (j.title_en !== en) patch.title_en = en; if (j.title_ar !== ar) patch.title_ar = ar; }
    if (!Object.keys(patch).length) continue;
    const { error } = await db.from('goal_journeys').update(patch).eq('id', j.id);
    if (error) { console.error(error); break; }
    changed = true;
  }
  if (changed) await loadGoalsDb(true);
}
// a step marked "same step as above" carries the same tag (5th item) as the step before it
const gbSame = (steps, i) => i > 0 && !!steps[i][4] && steps[i][4] === steps[i - 1][4];
const gbCount = (steps) => (steps || []).filter((x, i) => !gbSame(steps, i)).length;
const gbTrim = (x) => { while (x.length > 1 && x[x.length - 1] == null) x.pop(); return x; };
const wordsOf = (txt) => (txt || '').split(/\s+/).filter(Boolean).length;

// where to cut a surah into steps: about minA..maxA ayahs each, preferably where a new section (ruku) starts
function suggestCuts(words, rukuStart, pageStart, minA, maxA) {
  const N = words.length - 1;
  if (N <= maxA + 2) return new Set();
  const INF = 1e9, best = Array(N + 1).fill(INF), prev = Array(N + 1).fill(0);
  best[0] = 0;
  const pre = [0];
  for (let i = 1; i <= N; i++) pre[i] = pre[i - 1] + words[i];
  for (let i = 1; i <= N; i++) {
    for (let L = 1; L <= Math.min(i, maxA + 6); L++) {
      const j = i - L;
      if (best[j] >= INF) continue;
      const w = pre[i] - pre[j];
      let c = 2;
      if (L < minA) c += (minA - L) ** 2 * 2;
      if (L > maxA) c += (L - maxA) ** 2 * 2;
      if (w > 140) c += (w - 140) / 8;
      if (i === N || rukuStart[i + 1]) c -= 4; else if (pageStart[i + 1]) c -= 1;
      if (best[j] + c < best[i]) { best[i] = best[j] + c; prev[i] = j; }
    }
  }
  const cuts = new Set();
  for (let i = N; i > 0; i = prev[i]) if (prev[i] > 0) cuts.add(prev[i]);
  return cuts;
}

async function gbSave(id, patch) {
  const { error } = await db.from('goal_sets').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', id);
  if (error) throw error;
  await loadGoalsDb(true);
}

const gbCollapsed = new Set();   // journeys the teacher folded; they stay folded while the page redraws
const jOf = (r) => (r.journey_id && journeyRows.some((j) => j.id === r.journey_id) ? r.journey_id : null);
async function gbNormalize() {   // positions follow the order on screen, so moving a stage or a journey is a simple swap
  for (let i = 0; i < goalRows.length; i++) {
    if (goalRows[i].position === i) continue;
    const { error } = await db.from('goal_sets').update({ position: i }).eq('id', goalRows[i].id);
    if (error) throw error;
    goalRows[i].position = i;
  }
  for (let i = 0; i < journeyRows.length; i++) {
    if (journeyRows[i].position === i) continue;
    const { error } = await db.from('goal_journeys').update({ position: i }).eq('id', journeyRows[i].id);
    if (error) throw error;
    journeyRows[i].position = i;
  }
}
const nextStagePos = () => goalRows.reduce((m, r) => Math.max(m, (r.position || 0) + 1), 0);

async function viewGoalsBuilder() {
  await loadGoalsDb(true);
  if (goalsDbState === 'db') await gbRenumber();
  if (gb.id && goalRows.find((r) => r.id === gb.id)) return gbEdit();
  gb.id = null;
  const missing = goalsDbState === 'missing';
  const jok = journeysState === 'ok' && !missing;
  const stageName = (r) => esc(lang === 'ar' ? r.title_ar || r.title_en : r.title_en || r.title_ar);
  const stageCard = (r, grp, gi) => {
    const i = goalRows.indexOf(r);
    const moveSel = jok ? `<select class="gbmove" data-mv="${r.id}" aria-label="${esc(t('jnMove'))}"><option value="">${esc(t('jnMove'))}</option>
        ${journeyRows.filter((j) => j.id !== jOf(r)).map((j) => `<option value="${j.id}">${esc(jnName(j.id))}</option>`).join('')}${jOf(r) ? `<option value="none">${esc(t('jnNone'))}</option>` : ''}</select>` : '';
    return `<div class="card gbgoal" style="--i:${Math.min(i, 12)}"><span class="gbbadge" aria-hidden="true"><small>${esc(t('gbStageWord'))}</small><b>${i + 1}</b></span>
      <div class="grow"><b class="gbname">${stageName(r)}</b><div class="gbchip">${ICONS.book}<span>${esc(t('gbSteps').replace('{n}', gbCount(r.steps)))}</span></div></div>
      <span class="gbbtns"><button data-up="${r.id}" aria-label="\u2191" ${gi === 0 ? 'disabled' : ''}>\u2191</button><button data-down="${r.id}" aria-label="\u2193" ${gi === grp.length - 1 ? 'disabled' : ''}>\u2193</button>
      <button class="primary" data-edit="${r.id}">${t('gbEdit')}</button><button class="dangerbtn" data-del="${r.id}">${t('deleteRec')}</button>${moveSel}</span></div>`;
  };
  const loose = goalRows.filter((r) => !jOf(r));
  const flat = !jok || !journeyRows.length;
  const looseHtml = loose.map((r, gi) => stageCard(r, loose, gi)).join('');
  const journeysHtml = jok ? journeyRows.map((j, k) => {
    const grp = goalRows.filter((r) => jOf(r) === j.id);
    return `<details class="jrn gbj" data-j="${j.id}" style="--i:${Math.min(k, 8)}" ${gbCollapsed.has(j.id) ? '' : 'open'}>
      <summary><span class="jbadge" aria-hidden="true"><small>${esc(t('jnWord'))}</small><b>${k + 1}</b></span>
        <div class="grow"><b class="gbname">${esc(jnTitle(j, k))}</b><div class="gbchip">${ICONS.flag}<span>${esc(t('jnStageCount').replace('{n}', grp.length))}</span></div></div>
        <span class="gbbtns"><button data-jup="${j.id}" aria-label="\u2191" ${k === 0 ? 'disabled' : ''}>\u2191</button><button data-jdown="${j.id}" aria-label="\u2193" ${k === journeyRows.length - 1 ? 'disabled' : ''}>\u2193</button>
        <button data-jren="${j.id}">${t('jnRename')}</button><button class="dangerbtn" data-jdel="${j.id}">${t('deleteRec')}</button></span><span class="gchev" aria-hidden="true"></span></summary>
      <div class="jbody">
        <div class="gbrange jrenbox" id="jr${j.id}" hidden><label>${esc(t('gbTitleEn'))} <input maxlength="120" value="${esc(j.title_en)}" data-jte="${j.id}"></label><label>${esc(t('gbTitleAr'))} <input maxlength="120" dir="rtl" value="${esc(j.title_ar)}" data-jta="${j.id}"></label><button class="primary" data-jsave="${j.id}">${t('profSave')}</button></div>
        ${grp.length ? grp.map((r, gi) => stageCard(r, grp, gi)).join('') : `<p class="muted center">${esc(t('jnEmpty'))}</p>`}
        <p><button data-jnewstage="${j.id}">${t('jnAddStage')}</button></p></div></details>`;
  }).join('') : '';
  $('#app').innerHTML = `<h1 class="ptitle">${t('gbTitle')}</h1><p class="muted">${t('gbIntro')}</p>
    ${missing ? `<div class="card msg err">${t('gbMissing')}</div>` : ''}
    ${!missing && journeysState === 'missing' ? `<div class="card msg err">${t('jnMissing')}</div>` : ''}
    ${goalsDbState === 'empty' ? `<div class="card"><p>${t('gbBuiltin')}</p><p><button class="primary" id="gbcopy">${t('gbCopy')}</button></p></div>` : ''}
    ${goalsDbState === 'db' && !goalRows.some((r) => goalsBuiltin.some((g) => g.en === r.title_en)) && !goalRows.some((r) => gbAutoEn(r.title_en)) ? `<div class="card"><p>${t('gbRestoreText')}</p><p><button class="primary" id="gbrestore">${t('gbRestore')}</button></p></div>` : ''}
    ${loose.length && !flat ? `<section class="card jloose"><h2>${esc(t('jnLooseHead'))}</h2><p class="muted small">${esc(t('jnLooseHelp'))}</p>${looseHtml}<p><button class="primary" id="jgroup">${t('jnGroupAll')}</button></p></section>` : flat ? looseHtml : ''}
    ${journeysHtml}
    ${missing ? '' : `<p class="gbfootbtns">${jok ? `<button class="primary" id="jnew">${t('jnNew')}</button> ` : ''}${jok && journeyRows.length ? '' : `<button class="primary" id="gbnew">${t('gbNew')}</button>`}</p>`}`;
  const run = async (fn) => { try { await fn(); } catch (e) { console.error(e); alert(t('errGeneric')); } viewGoalsBuilder(); };
  if ($('#gbcopy')) $('#gbcopy').onclick = () => run(async () => {
    const { error } = await db.from('goal_sets').insert(goalsBuiltin.map((g, i) => ({ position: i, title_en: g.en, title_ar: g.ar, steps: g.steps })));
    if (error) throw error;
  });
  if ($('#gbrestore')) $('#gbrestore').onclick = () => run(async () => {
    const n = goalsBuiltin.length;
    for (let i = 0; i < goalRows.length; i++) {
      const u = await db.from('goal_sets').update({ position: n + i }).eq('id', goalRows[i].id);
      if (u.error) throw u.error;
    }
    const { error } = await db.from('goal_sets').insert(goalsBuiltin.map((g, i) => ({ position: i, title_en: g.en, title_ar: g.ar, steps: g.steps })));
    if (error) throw error;
  });
  const newStage = async (jid) => {
    const n = goalRows.length + 1, row = { position: nextStagePos(), title_en: `Stage ${n}`, title_ar: `\u0627\u0644\u0645\u0631\u062d\u0644\u0629 ${n}`, steps: [] };
    if (jid) row.journey_id = jid;
    const { data, error } = await db.from('goal_sets').insert(row).select('id').single();
    if (error) { console.error(error); alert(t('errGeneric')); return; }
    gb.id = data.id; viewGoalsBuilder();
  };
  if ($('#gbnew')) $('#gbnew').onclick = () => newStage(null);
  $$('[data-jnewstage]').forEach((b) => { b.onclick = () => newStage(b.dataset.jnewstage); });
  const newJourney = async () => {
    const n = journeyRows.length + 1;
    const { data, error } = await db.from('goal_journeys').insert({ position: n - 1, title_en: `Journey ${n}`, title_ar: `\u0627\u0644\u0631\u062d\u0644\u0629 ${n}` }).select('id').single();
    if (error) throw error;
    return data.id;
  };
  if ($('#jnew')) $('#jnew').onclick = () => run(async () => { await newJourney(); });
  if ($('#jgroup')) $('#jgroup').onclick = () => run(async () => {
    const jid = await newJourney();
    for (const r of loose) { const u = await db.from('goal_sets').update({ journey_id: jid }).eq('id', r.id); if (u.error) throw u.error; }
  });
  $$('[data-edit]').forEach((b) => { b.onclick = () => { gb.id = b.dataset.edit; viewGoalsBuilder(); }; });
  $$('[data-del]').forEach((b) => { b.onclick = () => { if (confirm(t('gbConfirmDel'))) run(async () => { const { error } = await db.from('goal_sets').delete().eq('id', b.dataset.del); if (error) throw error; }); }; });
  const swapStage = (id, d) => run(async () => {
    await gbNormalize();
    const r = goalRows.find((x) => x.id === id), grp = goalRows.filter((x) => jOf(x) === jOf(r)), gi = grp.indexOf(r), c = grp[gi + d];
    if (!c) return;
    const p = r.position, q = c.position;
    const r1 = await db.from('goal_sets').update({ position: q }).eq('id', r.id);
    const r2 = await db.from('goal_sets').update({ position: p }).eq('id', c.id);
    if (r1.error || r2.error) throw (r1.error || r2.error);
  });
  $$('[data-up]').forEach((b) => { b.onclick = () => swapStage(b.dataset.up, -1); });
  $$('[data-down]').forEach((b) => { b.onclick = () => swapStage(b.dataset.down, 1); });
  $$('[data-mv]').forEach((s) => {
    s.onchange = () => { if (!s.value) return; run(async () => {
      const { error } = await db.from('goal_sets').update({ journey_id: s.value === 'none' ? null : s.value, position: nextStagePos() }).eq('id', s.dataset.mv);
      if (error) throw error;
    }); };
  });
  const swapJourney = (id, d) => run(async () => {
    await gbNormalize();
    const k = journeyRows.findIndex((x) => x.id === id), c = journeyRows[k + d];
    if (!c) return;
    const r1 = await db.from('goal_journeys').update({ position: c.position }).eq('id', id);
    const r2 = await db.from('goal_journeys').update({ position: journeyRows[k].position }).eq('id', c.id);
    if (r1.error || r2.error) throw (r1.error || r2.error);
  });
  $$('[data-jup]').forEach((b) => { b.onclick = () => swapJourney(b.dataset.jup, -1); });
  $$('[data-jdown]').forEach((b) => { b.onclick = () => swapJourney(b.dataset.jdown, 1); });
  $$('[data-jren]').forEach((b) => { b.onclick = () => { const box = $('#jr' + b.dataset.jren); box.hidden = !box.hidden; }; });
  $$('[data-jsave]').forEach((b) => {
    b.onclick = () => run(async () => {
      const id = b.dataset.jsave;
      const { error } = await db.from('goal_journeys').update({ title_en: $(`[data-jte="${id}"]`).value.trim(), title_ar: $(`[data-jta="${id}"]`).value.trim() }).eq('id', id);
      if (error) throw error;
    });
  });
  $$('[data-jdel]').forEach((b) => { b.onclick = () => { if (confirm(t('jnConfirmDel'))) run(async () => { const { error } = await db.from('goal_journeys').delete().eq('id', b.dataset.jdel); if (error) throw error; }); }; });
  $$('details.gbj').forEach((d) => d.addEventListener('toggle', () => { if (d.open) gbCollapsed.delete(d.dataset.j); else gbCollapsed.add(d.dataset.j); }));
}

function gbEdit() {
  const row = goalRows.find((r) => r.id === gb.id);
  let steps = (row.steps || []).map((x) => x.slice());
  const nums = []; { let c = 0; steps.forEach((x, i) => { if (!gbSame(steps, i)) c++; nums[i] = c; }); }
  const stepRow = (it, i) => {
    const joined = gbSame(steps, i);
    const n = ayahCount(it[0]) || (surahs[it[0] - 1] && surahs[it[0] - 1].numberOfAyahs) || 0;
    const a = it[1] || 1, b = it[2] || n;
    const whole = a === 1 && b === n;
    const same = steps.map((x, k) => (x[0] === it[0] ? k : -1)).filter((k) => k >= 0);
    const inStage = new Set(); same.forEach((k) => { for (let v = steps[k][1] || 1; v <= (steps[k][2] || n); v++) inStage.add(v); });
    const finalBox = same.length > 1 && same[same.length - 1] === i && inStage.size >= n
      ? `<label class="gbfinal"><input type="checkbox" data-fin="${i}" ${same.some((k) => steps[k][3] === 'x') ? '' : 'checked'}> ${esc(t('gbFinal'))}</label>` : '';
    return `<div class="gbstep ${joined ? 'joined' : ''}"><span class="gbn">${joined ? '+' : nums[i]}</span><b>${esc(surahName(it[0]))}</b>
      <small class="muted">${whole ? esc(t('wholeSurah2')) : esc(t('partAyahs').replace('{a}', a).replace('{b}', b))} \u00b7 ${esc(t('gbAyahsN').replace('{n}', b - a + 1))}</small>
      <span class="gbbtns">${i > 0 ? `<button data-sj="${i}">${esc(joined ? t('gbSplitOff') : t('gbJoin'))}</button>` : ''}<button data-sa="${i}">+ ${esc(t('gbAddAfter'))}</button><button data-se="${i}">${esc(t('gbEditRange'))}</button><button data-su="${i}" aria-label="\u2191" ${i === 0 ? 'disabled' : ''}>\u2191</button><button data-sd="${i}" aria-label="\u2193" ${i === steps.length - 1 ? 'disabled' : ''}>\u2193</button><button class="dangerbtn" data-sx="${i}" aria-label="${esc(t('removeGoal'))}">\u00d7</button></span>${finalBox}
      <div class="gbrange" id="gbr${i}" hidden><label>${esc(t('gbFrom'))} <input type="number" min="1" max="${n}" value="${a}" data-rf="${i}"></label><label>${esc(t('gbTo'))} <input type="number" min="1" max="${n}" value="${b}" data-rt="${i}"></label><button class="primary" data-rs="${i}">${esc(t('profSave'))}</button> <span class="muted small" data-rm="${i}"></span></div></div>`;
  };
  $('#app').innerHTML = `<a class="backlink" href="#" id="gbback">${t('gbTitle')}</a>
    <h1 class="ptitle">${t('gbEditTitle')}</h1>
    <section class="card"><label for="gbte">${t('gbTitleEn')}</label><input id="gbte" maxlength="120" value="${esc(row.title_en)}">
      <label for="gbta">${t('gbTitleAr')}</label><input id="gbta" maxlength="120" dir="rtl" value="${esc(row.title_ar)}">
      <p><button class="primary" id="gbsavet">${t('profSave')}</button> <span id="gbtmsg" class="muted"></span></p></section>
    <section class="card"><h2>${t('gbStepsHead')} (${gbCount(steps)})</h2>
      ${steps.length ? steps.map(stepRow).join('') : `<p class="muted">${t('gbNoSteps')}</p>`}</section>
    <section class="card"><h2>${t('gbAddHead')}</h2>
      <div class="gbpick"><select id="gbs" aria-label="${esc(t('surahs'))}">${orderedSurahs().map((x) => `<option value="${x.number}">${x.number}. ${esc(lang === 'ar' ? x.name : x.englishName)}</option>`).join('')}</select>
      <button class="primary" id="gbopen">${t('gbSplit')}</button> <button id="gbwhole">${t('gbAddWhole')}</button></div>
      <div class="gbpick"><label for="gbat">${t('gbAtLabel')}</label><select id="gbat"><option value="${steps.length}">${esc(t('gbAtEnd'))}</option><option value="0">${esc(t('gbAtStart'))}</option>${steps.map((x, k) => `<option value="${k + 1}">${esc(t('gbAtAfter').replace('{n}', k + 1))} (${esc(surahName(x[0]))})</option>`).join('')}</select></div>
      <p class="muted small">${t('gbSplitHelp')} ${t('gbHafsNote')}</p></section>
    <div id="gbsplit"></div>`;
  $('#gbback').onclick = (e) => { e.preventDefault(); gb.id = null; viewGoalsBuilder(); };
  $('#gbsavet').onclick = async () => {
    try { await gbSave(gb.id, { title_en: $('#gbte').value.trim(), title_ar: $('#gbta').value.trim() }); $('#gbtmsg').textContent = t('profSaved'); } catch (e) { console.error(e); $('#gbtmsg').textContent = t('errGeneric'); }
  };
  const saveSteps = async () => {
    // a tag that no longer joins two neighbouring steps is removed
    steps.forEach((x, i) => { if (x[4] && !gbSame(steps, i) && !(steps[i + 1] && steps[i + 1][4] === x[4])) { x[4] = null; gbTrim(x); } });
    try { await gbSave(gb.id, { steps }); } catch (e) { console.error(e); alert(t('errGeneric')); } gbEdit(); };
  $$('[data-su]').forEach((b) => { b.onclick = () => { const i = +b.dataset.su; [steps[i - 1], steps[i]] = [steps[i], steps[i - 1]]; saveSteps(); }; });
  $$('[data-sd]').forEach((b) => { b.onclick = () => { const i = +b.dataset.sd; [steps[i + 1], steps[i]] = [steps[i], steps[i + 1]]; saveSteps(); }; });
  $$('[data-fin]').forEach((c) => {
    c.onchange = () => {
      const sn = steps[+c.dataset.fin][0];
      steps.forEach((x) => { if (x[0] === sn) { if (c.checked) { if (x.length > 4) x[3] = null; else x.splice(3); } else { x[1] = x[1] || 1; x[2] = x[2] || null; x[3] = 'x'; } } });
      saveSteps();
    };
  });
  $$('[data-sx]').forEach((b) => { b.onclick = () => { steps.splice(+b.dataset.sx, 1); saveSteps(); }; });
  const insAt = () => { const v = +$('#gbat').value; return Number.isFinite(v) ? Math.max(0, Math.min(steps.length, v)) : steps.length; };
  $$('[data-sa]').forEach((b) => { b.onclick = () => { $('#gbat').value = String(+b.dataset.sa + 1); $('#gbs').scrollIntoView({ behavior: 'smooth', block: 'center' }); $('#gbs').focus(); }; });
  $$('[data-sj]').forEach((b) => {
    b.onclick = () => {
      const i = +b.dataset.sj, x = steps[i], p = steps[i - 1];
      if (gbSame(steps, i)) { x[4] = null; gbTrim(x); }
      else { const tag = p[4] || 'g' + Date.now().toString(36); while (p.length < 5) p.push(null); p[4] = tag; while (x.length < 5) x.push(null); x[4] = tag; }
      saveSteps();
    };
  });
  $$('[data-se]').forEach((b) => { b.onclick = () => { const r = $('#gbr' + b.dataset.se); r.hidden = !r.hidden; }; });
  $$('[data-rs]').forEach((b) => {
    b.onclick = () => {
      const i = +b.dataset.rs, it = steps[i];
      const n = ayahCount(it[0]) || (surahs[it[0] - 1] && surahs[it[0] - 1].numberOfAyahs) || 0;
      const x = +$(`[data-rf="${i}"]`).value, y = +$(`[data-rt="${i}"]`).value;
      if (!(x >= 1 && y >= x && y <= n)) { $(`[data-rm="${i}"]`).textContent = t('gbRangeBad'); return; }
      steps[i] = gbTrim((x === 1 && y === n && !it[3] && !it[4]) ? [it[0]] : [it[0], x, y, it[3] || null, it[4] || null]);
      saveSteps();
    };
  });
  $('#gbwhole').onclick = () => { steps.splice(insAt(), 0, [+$('#gbs').value]); saveSteps(); };

  $('#gbopen').onclick = async () => {
    const n = +$('#gbs').value, box = $('#gbsplit');
    box.innerHTML = `<p class="muted center">${t('loading')}</p>`;
    const d = await loadSurah(n);
    const N = d.ar.length;
    const words = [0], rukuStart = [false, false], pageStart = [false, false];
    d.ar.forEach((txt, i) => {
      words.push(wordsOf(txt));
      if (i > 0) { rukuStart[i + 1] = d.meta[i].ruku !== d.meta[i - 1].ruku; pageStart[i + 1] = d.meta[i].page !== d.meta[i - 1].page; }
    });
    let cuts = new Set(), minA = 5, maxA = 8;
    const chunks = () => { const out = []; let a = 1; for (let i = 1; i <= N; i++) if (i === N || cuts.has(i)) { out.push([a, i]); a = i + 1; } return out; };
    const draw = () => {
      const cs = chunks(), startOf = {};
      cs.forEach((c, k) => { startOf[c[0]] = k; });
      let html = `<section class="card gbsplit"><h2>${esc(surahName(n))} \u00b7 ${esc(t('gbAyahsN').replace('{n}', N))}</h2>
        <div class="gbctl"><label>${t('gbMin')} <input id="gbmin" type="number" min="1" max="30" value="${minA}"></label><label>${t('gbMax')} <input id="gbmax" type="number" min="1" max="40" value="${maxA}"></label>
        <button id="gbsug">${t('gbSuggest')}</button><button id="gbnone">${t('gbNoCuts')}</button></div>`;
      for (let i = 1; i <= N; i++) {
        if (startOf[i] !== undefined) {
          const c = cs[startOf[i]], w = words.slice(c[0], c[1] + 1).reduce((m, x) => m + x, 0), L = c[1] - c[0] + 1;
          html += `<div class="gbchead"><b>${esc(t('gbStepN').replace('{n}', startOf[i] + 1))}</b> \u00b7 ${esc(t('partAyahs').replace('{a}', c[0]).replace('{b}', c[1]))} \u00b7 ${esc(t('gbAyahsN').replace('{n}', L))} \u00b7 ${esc(t('gbWordsN').replace('{n}', w))}
            ${cs.length > 1 && L > maxA + 2 ? `<em class="gbwarn">${t('gbLong')}</em>` : ''}${cs.length > 1 && L < minA ? `<em class="gbwarn">${t('gbShort')}</em>` : ''}</div>`;
        }
        html += `<div class="gbayah">${rukuStart[i] ? `<em class="gbsec">${t('gbSection')}</em>` : ''}<span class="gbnum">${i}</span><span class="gbtxt">${esc(d.ar[i - 1])}</span></div>`;
        if (i < N) html += `<button class="gbcut ${cuts.has(i) ? 'on' : ''}" data-cut="${i}" aria-label="${esc(t('gbCutHere'))}"><span>${cuts.has(i) ? '\u2702 ' + esc(t('gbCutHere')) : ''}</span></button>`;
      }
      html += `<p class="gbfoot"><button class="primary" id="gbadd">${t('gbAddSteps')} (${cs.length})</button></p></section>`;
      box.innerHTML = html;
      $$('[data-cut]').forEach((b) => { b.onclick = () => { const i = +b.dataset.cut; cuts.has(i) ? cuts.delete(i) : cuts.add(i); draw(); }; });
      $('#gbsug').onclick = () => { minA = Math.max(1, +$('#gbmin').value || 5); maxA = Math.max(minA, +$('#gbmax').value || 8); cuts = suggestCuts(words, rukuStart, pageStart, minA, maxA); draw(); };
      $('#gbnone').onclick = () => { cuts = new Set(); draw(); };
      $('#gbadd').onclick = () => {
        steps.splice(insAt(), 0, ...chunks().map((c) => (c[0] === 1 && c[1] === N ? [n] : [n, c[0], c[1]])));
        saveSteps();
      };
    };
    cuts = suggestCuts(words, rukuStart, pageStart, minA, maxA);
    draw();
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
}

async function viewGoals() {
  if (!session) { location.assign('/login'); return; }
  const [knownHtml] = await Promise.all([knownCard(), loadMyGoals()]);
  const gs = goalsState();
  const cur = gs.cur >= 0 ? gs.list[gs.cur] : null;
  const nx = cur ? nextOf(cur.steps) : null;
  const jp = juzProgress();
  /* the ring shows the Juz' the student worked on most recently (any approved ayah counts, from the teacher's goals or their own);
     a new student, or one who finished that Juz', sees the Juz' of the next step */
  let jn = 0, best = 0;
  Object.keys(coveredAt).forEach((sn) => Object.keys(coveredAt[sn]).forEach((an) => { if (coveredAt[sn][an] > best) { best = coveredAt[sn][an]; jn = hizbOf(+sn, +an); } }));
  const nextJ = nx ? hizbOf(nx.s, nx.whole ? 1 : (nx.missing || nx.a || 1)) : 0;
  if (!jn || (jp[jn - 1].pct >= 100 && nextJ)) jn = nextJ || jn || 60;
  const ex = jp[jn - 1].exact, got = jp[jn - 1].got;
  const pct = ex >= 10 || !got ? Math.floor(ex) : Math.max(0.1, Math.round(ex * 10) / 10);   // a short surah is under 1% of a Juz', so small amounts show one decimal
  const dec = pct % 1 ? 1 : 0;
  const R = 54, C = 2 * Math.PI * R, off = C * (1 - (got ? Math.max(pct, 2.5) : 0) / 100);
  const ring = `<div class="ring" role="img" aria-label="${esc(t('hizbN').replace('{n}', jn))}: ${pct}%">
      <svg viewBox="0 0 140 140" width="150" height="150"><circle cx="70" cy="70" r="${R}" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="11"/>
        <circle cx="70" cy="70" r="${R}" fill="none" stroke="var(--hero-gold)" stroke-width="11" stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" style="--c:${C.toFixed(1)}" transform="rotate(-90 70 70)"/></svg>
      <div class="ringtxt"><b data-count="${pct}" data-dec="${dec}" data-suf="%">${pct}%</b><span>${esc(t('hizbN').replace('{n}', jn))}</span></div></div>`;
  const mineN = myGoals.length;
  $('#app').innerHTML = `${knownHtml}<section class="hero2 orn dash goalshero">
      <div class="hero2-text"><h1>${t('navGoals')}</h1><p>${esc(t('goalsHeroSub').replace('{n}', jn))}</p></div>
      ${ring}
    </section>
    <div class="gchoose">
      <a class="gchoice" href="/goals/teacher"><i class="ico ic-flag">${ICONS.flag}</i>
        <div><h2>${t('gcTeacherT')}</h2><p>${t('gcTeacherP')}</p>
        <span class="gmeta">${cur ? esc(t('goalCount').replace('{a}', cur.done).replace('{b}', cur.steps.length)) : esc(t('goalAllDone'))}</span></div><b class="go" aria-hidden="true"></b></a>
      <a class="gchoice" href="/goals/mine"><i class="ico ic-user">${ICONS.user}</i>
        <div><h2>${t('gcMineT')}</h2><p>${t('gcMineP')}</p>
        <span class="gmeta">${esc(mineN ? t('gcMineN').replace('{n}', mineN) : t('gcMineNone'))}</span></div><b class="go" aria-hidden="true"></b></a>
      ${knownHtml ? '' : `<a class="gchoice gknow" href="/known"><i class="ico ic-check">${ICONS.check}</i>
        <div><h2>${t('mpAdd')}</h2><p>${t('khText')}</p></div><b class="go" aria-hidden="true"></b></a>`}
    </div>`;
  wireKnownCard();
  checkCelebrate();
}

async function viewGoalsTeacher() {
  if (!session) { location.assign('/login'); return; }
  await loadMyGoals();
  const gs = goalsState();
  const hidden = gs.cur >= 0 ? gs.list.length - 1 - gs.cur : 0;   // stages after the current one stay out of sight until they unlock
  const card = (x, i) => {
    const locked = false, complete = x.done === x.steps.length, isCur = i === gs.cur;
    const gp = Math.round(x.got / x.total * 100);
    const nx = isCur ? nextOf(x.steps) : null;
    const status = complete ? `<b class="ok">${ICONS.check}${t('goalDone')}</b>` : `<b class="pct" data-count="${gp}" data-suf="%">${gp}%</b>`;
    const head = `<div class="ghead"><span class="gnum" aria-hidden="true">${i + 1}</span><div class="gtitle"><h2>${esc(x.g[lang])}</h2><small class="gcount">${esc(t('goalCount').replace('{a}', x.done).replace('{b}', x.steps.length))}</small></div><span class="gstat">${status}</span></div>`;
    const bar = `<div class="goalbar"><i style="width:${gp}%"></i></div>`;
    const tiles = `<div class="stgrid">${x.steps.map((st, k) => stile(st, '', nx === st, isCur && st.state === 'new' && st !== nx, k)).join('')}</div>`;
    const chev = `<span class="gchev" aria-hidden="true"></span>`;
    return `<details class="tgoal card ${isCur ? 'current' : complete ? 'complete' : 'locked'}" ${isCur ? 'open' : ''}><summary aria-label="${esc(x.g[lang])}">${head}${bar}${chev}</summary>${tiles}</details>`;
  };
  // stages are grouped by journey; a journey after the current one shows as one locked card
  const groups = [];
  gs.list.forEach((x, i) => {
    const jid = x.g.jid || null;
    let g = groups[groups.length - 1];
    if (!g || g.jid !== jid) { g = { jid, items: [] }; groups.push(g); }
    g.items.push({ x, i });
  });
  const curJ = gs.cur >= 0 && gs.list[gs.cur].g.jid ? jnIndex(gs.list[gs.cur].g.jid) : -1;   // the journey the student is in right now
  let out = '', lockedShown = false;
  groups.forEach((g) => {
    const vis = g.items.filter(({ i }) => !(gs.cur >= 0 && i > gs.cur));
    const inner = vis.map(({ x, i }) => card(x, i)).join('');
    const k = g.jid ? jnIndex(g.jid) : -1;
    if (k < 0) { out += inner; return; }
    const name = jnTitle(journeyRows[k], k);
    if (!vis.length) {
      if (lockedShown) return;
      lockedShown = true;
      out += `<div class="jrn locked card jlock"><span class="jbadge" aria-hidden="true"><small>${esc(t('jnWord'))}</small><b>${k + 1}</b></span><div class="gtitle"><h2>${esc(name)}</h2><small class="gcount">${esc(t('jnStagesN').replace('{a}', 0).replace('{b}', g.items.length))}</small></div><b class="lock">${ICONS.lock}${esc(curJ >= 0 ? t('jnLocked').replace('{n}', curJ + 1) : t('goalLocked').replace('{n}', gs.cur + 1))}</b></div>`;
      return;
    }
    const done = g.items.filter(({ x }) => x.done === x.steps.length).length, n = g.items.length;
    const got = g.items.reduce((m, { x }) => m + x.got, 0), total = g.items.reduce((m, { x }) => m + x.total, 0) || 1, pct = Math.round(got / total * 100);
    const complete = done === n, isCur = g.items.some(({ i }) => i === gs.cur);
    const status = complete ? `<b class="ok">${ICONS.check}${esc(t('jnDone'))}</b>` : `<b class="pct" data-count="${pct}" data-suf="%">${pct}%</b>`;
    out += `<details class="jrn ${isCur ? 'current' : complete ? 'complete' : ''}" ${isCur ? 'open' : ''}><summary><span class="jbadge" aria-hidden="true"><small>${esc(t('jnWord'))}</small><b>${k + 1}</b></span>
      <div class="gtitle"><h2>${esc(name)}</h2><small class="gcount">${esc(t('jnStagesN').replace('{a}', done).replace('{b}', n))}</small></div><span class="gstat">${status}</span><span class="gchev" aria-hidden="true"></span>
      <div class="goalbar"><i style="width:${pct}%"></i></div></summary><div class="jbody">${inner}</div></details>`;
  });
  $('#app').innerHTML = `<a class="backlink" href="/goals">${t('navGoals')}</a>
    <h1 class="ptitle">${t('gcTeacherT')}</h1><p class="muted">${t('tgIntro')}</p>
    ${out}${hidden > 0 && !lockedShown ? `<p class="muted center">${esc(t('tgMore').replace('{n}', hidden))}</p>` : ''}${gs.cur < 0 ? `<div class="card center">${t('goalAllDone')}</div>` : ''}`;
  $$('details.jrn').forEach((d) => d.addEventListener('toggle', () => { if (d.open) d.querySelectorAll('.stile.rv').forEach((x) => x.classList.add('in')); }));
  wireTiles();
  checkCelebrate();
}

async function viewGoalsMine() {
  if (!session) { location.assign('/login'); return; }
  await loadMyGoals();
  const mgSteps = goalSteps({ steps: myGoals.map((g) => g.it) });
  const tiles = mgSteps.map((st, i) => stile(st, `<button class="xbtn" data-rm="${myGoals[i].id}" aria-label="${esc(t('removeGoal'))}" title="${esc(t('removeGoal'))}">\u00d7</button>`, false, false, i)).join('');
  $('#app').innerHTML = `<a class="backlink" href="/goals">${t('navGoals')}</a>
    <h1 class="ptitle">${t('myGoalsTitle')}</h1><p class="muted">${t('myGoalsHelp')}</p>
    ${myWait.length ? `<section class="card waitgoals"><h3>${ICONS.clock || ''}${t('goalWaitTitle')}</h3>
      ${myWait.map((w) => `<div class="waitrow"><div class="grow"><b>${esc(surahName(w.n))}</b><div class="muted small">${t('goalWaitItem')}</div></div>
        <button class="xbtn" data-rm="${w.id}" aria-label="${esc(t('removeGoal'))}" title="${esc(t('removeGoal'))}">\u00d7</button></div>`).join('')}</section>` : ''}
    ${mgSteps.length ? `<div class="stgrid">${tiles}</div>` : myWait.length ? '' : `<div class="card center muted">${t('myGoalsNone')}</div>`}
    <section class="card mygoals"><h2>${t('askGoalHead')}</h2>
      <p class="muted">${t('askGoalHelp')}</p>
      <form id="mgform" class="mgform">
        <select id="mgs" aria-label="${esc(t('surahs'))}">${orderedSurahs().map((x) => `<option value="${x.number}">${x.number}. ${esc(lang === 'ar' ? x.name : x.englishName)}</option>`).join('')}</select>
        <button class="primary">${t('askGoalBtn')}</button></form></section>`;
  wireTiles();
  checkCelebrate();
  $$('[data-rm]').forEach((b) => { b.onclick = async () => { await removeMyGoal(b.dataset.rm); viewGoalsMine(); }; });
  $('#mgform').onsubmit = async (e) => {
    e.preventDefault();
    e.submitter && (e.submitter.disabled = true);
    if (!(await askGoal(+$('#mgs').value))) alert(t('askErr'));
    viewGoalsMine();
  };
}

/* surah names in the reader's language only; Arabic shown without diacritics so it never clips */
const arPlain = (x) => String(x).replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '').replace(/\u0671/g, '\u0627');
const surahTitle = (x) => (lang === 'ar' ? arPlain(x.name).replace(/^\u0633\u0648\u0631\u0629\s*/, '') : x.englishName);
const ayN = (n) => (lang !== 'ar' ? `${n} ${n === 1 ? 'ayah' : 'ayahs'}` : n === 1 ? '\u0622\u064a\u0629 \u0648\u0627\u062d\u062f\u0629' : n === 2 ? '\u0622\u064a\u062a\u0627\u0646' : n <= 10 ? `${n} \u0622\u064a\u0627\u062a` : `${n} \u0622\u064a\u0629`);
async function viewSurahs() {
  const app = $('#app');
  if (session && !isTeacher()) await loadMyGoals();
  const q0 = new URLSearchParams(location.search).get('q') || '';
  if ($('#gq')) $('#gq').value = q0;
  const goalSets = CONFIG.GOALS.map((g) => new Set(goalSteps(g).map((x) => x.s)));
  const mineSet = new Set(myGoals.map((g) => g.it[0]));
  let view = 'surah', chip = 'all', query = q0, sel = null;
  const spanOf = (kind, n) => {
    const L = kind === 'juz' ? JUZ_START : HIZB_START, st = L[n - 1], nx = L[n] || [114, 7];
    const out = [];
    for (let sn = st[0]; sn <= Math.min(nx[0], 114); sn++) {
      const a = sn === st[0] ? st[1] : 1, b = sn === nx[0] ? nx[1] - 1 : ayahCount(sn);
      if (b >= a) out.push({ sn, a, b });
    }
    return out;
  };
  const staff = session && isTeacher();
  const tabs = [];
  const gs = staff ? null : goalsState();
  const nextStep = gs && gs.cur >= 0 ? (gs.list[gs.cur].steps.find((x) => x.state === 'prog') || gs.list[gs.cur].steps.find((x) => x.state !== 'done')) : null;
  const inProg = surahs.find((x) => covered[x.number] && covered[x.number].size && covered[x.number].size < ayahCount(x.number));
  const contHtml = nextStep
    ? `<a class="contcard" href="${stepLink(nextStep)}"><i class="ico ic-flag">${ICONS.flag}</i><span><small>${t('contTitle')}</small><b>${esc((nextStep.state === 'prog' ? t('dashContinue') : t('dashStart')).replace('{name}', stepName(nextStep)))}</b></span><span class="arr">\u203a</span></a>`
    : inProg ? `<a class="contcard" href="/surah/${inProg.number}"><i class="ico ic-flag">${ICONS.flag}</i><span><small>${t('contTitle')}</small><b>${esc(t('dashContinue').replace('{name}', surahName(inProg.number)))}</b></span><span class="arr">\u203a</span></a>` : '';
  app.innerHTML = `
    <div class="sectionhead"><h2>${t('allSurahs')}</h2></div>
    <div class="viewseg v-surah" id="viewseg" role="group"><b class="thumb"></b>
      <button data-v="surah">${t('vSurahs')}</button><button data-v="juz">${t('vJuz')}</button><button data-v="hizb">${t('vHizb')}</button></div>
    <div class="tabsline" id="chips">${tabs.map((c, i) => `<button class="tabb ${i === 0 ? 'active' : ''}" data-chip="${c[0]}">${esc(c[1])}</button>`).join('')}</div>
    <div class="mklegend" id="mklegend"><span class="mk-dot mk"></span>${t('meccan')} <span class="mk-dot md"></span>${t('medinan')}</div>
    <div class="grid" id="grid"></div>`;
  const nm = (n) => (lang === 'ar' ? surahs[n - 1].name : surahs[n - 1].englishName);
  const match = (q, ...texts) => !q || texts.some((x) => String(x).toLowerCase().includes(q));
  const startCard = (kind, n, st, extra) => {
    const sn = st[0], an = st[1];
    return `<a class="surah jh ${kind}" data-sel="${kind}:${n}" href="/surah/${sn}#ayah-${an}">
      <span class="num">${n}</span>
      <span class="names"><div class="ar">${esc(t(kind === 'juz' ? 'juzN' : 'hizbN').replace('{n}', n))}</div>
        <div class="en">${t('startsAt')} <bdi>${esc(nm(sn))}</bdi> ${an}${extra ? ` \u00b7 ${extra}` : ''}</div></span></a>`;
  };
  const draw = (q) => {
    query = (q || '').trim().toLowerCase();
    $('#chips').style.display = view === 'surah' ? '' : 'none';
    $('#mklegend').style.display = view === 'surah' ? '' : 'none';
    let html = '', count = 0;
    if (sel) {
      $('#chips').style.display = 'none'; $('#mklegend').style.display = 'none';
      const ttl = t(sel.kind === 'juz' ? 'juzN' : 'hizbN').replace('{n}', sel.n);
      $('#grid').innerHTML = `<div class="drillhead"><button class="chipbtn" id="drillback">${t('backTo')}</button><h3>${esc(ttl)}</h3></div>` +
        spanOf(sel.kind, sel.n).map((x, i) => `<a class="surah ${surahs[x.sn - 1].revelationType === 'Medinan' ? 'md' : 'mk'}" style="--i:${i}" href="/surah/${x.sn}#ayah-${x.a}">
          <span class="num">${x.sn}</span><span class="names"><div class="ar ${lang === 'ar' ? '' : 'lat'}">${esc(surahTitle(surahs[x.sn - 1]))}</div>
          <div class="en">${t('ayahsRange').replace('{a}', x.a).replace('{b}', x.b)}</div></span></a>`).join('');
      $('#drillback').onclick = () => { sel = null; draw(query); };
      return;
    }
    if (view === 'surah') {
      const stat = (x) => { const got = covered[x.number] ? covered[x.number].size : 0; return got >= ayahCount(x.number) ? 'done' : got ? 'prog' : 'new'; };
      const hit = (x) => !query || String(x.number) === query || x.englishName.toLowerCase().includes(query) || arPlain(x.name).includes(arPlain(query)) || x.englishNameTranslation.toLowerCase().includes(query);
      const card = (x, i) => {
        const got = covered[x.number] ? covered[x.number].size : 0;
        const done = got >= ayahCount(x.number);
        const pct = Math.round((got / ayahCount(x.number)) * 100);
        const mark = done ? `<span class="check" title="${esc(t('completed'))}">\u2713</span>` : got ? `<span class="progress">${got}/${ayahCount(x.number)}</span>` : '';
        const bar = got && !done ? `<span class="bar"><i style="width:${pct}%"></i></span>` : '';
        const place = x.revelationType === 'Medinan' ? 'md' : 'mk';
        const sub = lang === 'ar' ? `${t(place === 'md' ? 'medinan' : 'meccan')} \u00b7 ${ayN(ayahCount(x.number))}` : `${x.englishNameTranslation} \u00b7 ${ayN(ayahCount(x.number))}`;
        return `<a class="surah ${place} ${done ? 'done' : ''}" style="--i:${Math.min(i, 14)}" href="/surah/${x.number}">
          <span class="num">${x.number}</span>
          <span class="names"><div class="ar ${lang === 'ar' ? '' : 'lat'}">${esc(surahTitle(x))}</div>
            <div class="en"><bdi>${esc(sub)}</bdi></div>${bar}</span>${mark}</a>`;
      };
      if (chip === 'mine') {
        const seen = new Set();
        const groups = goalSets.map((set, gi) => ({ h: t('chipGoal').replace('{n}', gi + 1), list: [...set] }))
          .concat([{ h: t('addedByMe'), list: [...mineSet] }])
          .map((g) => ({ h: g.h, list: g.list.filter((n) => !seen.has(n) && seen.add(n)).map((n) => surahs[n - 1]).filter(hit).sort((a, b) => a.number - b.number) }))
          .filter((g) => g.list.length);
        count = groups.length;
        html = groups.map((g) => `<h3 class="grouph">${esc(g.h)}</h3>${g.list.map(card).join('')}`).join('');
      } else {
        const list = orderedSurahs().filter((x) => hit(x) && (chip === 'all' || stat(x) === chip));
        count = list.length;
        html = list.map(card).join('');
      }
    } else if (view === 'juz') {
      const items = JUZ_START.map((st, i) => ({ n: i + 1, st })).filter((x) => match(query, x.n, nm(x.st[0]), surahs[x.st[0] - 1].englishName, surahs[x.st[0] - 1].name));
      count = items.length;
      html = items.map((x) => startCard('juz', x.n, x.st)).join('');
    } else {
      const items = HIZB_START.map((st, i) => ({ n: i + 1, st })).filter((x) => match(query, x.n, nm(x.st[0]), surahs[x.st[0] - 1].englishName, surahs[x.st[0] - 1].name));
      count = items.length;
      html = items.map((x) => startCard('hizb', x.n, x.st, t('juzN').replace('{n}', Math.ceil(x.n / 2)))).join('');
    }
    $('#grid').innerHTML = html || `<p class="muted center" style="grid-column:1/-1">${t(chip === 'all' || query ? 'nothingFound' : 'emptyTab')}</p>`;
  };
  window.surahDraw = draw;
  $('#grid').onclick = (e) => {
    const a = e.target.closest('[data-sel]');
    if (!a) return;
    e.preventDefault();
    const [kind, n] = a.dataset.sel.split(':');
    sel = { kind, n: +n };
    draw(query);
    window.scrollTo(0, 0);
  };
  draw(q0);
  $$('[data-v]').forEach((b) => {
    b.onclick = () => { sel = null; view = b.dataset.v; $('#viewseg').className = 'viewseg v-' + view; draw(query); };
  });
  $$('[data-chip]').forEach((b) => {
    b.onclick = () => {
      chip = b.dataset.chip;
      $$('[data-chip]').forEach((x) => x.classList.toggle('active', x === b));
      draw(query);
    };
  });
}

async function viewSurah(n) {
  const app = $('#app');
  if (!n || n < 1 || n > 114) { location.replace('/'); return; }
  const s = surahs[n - 1];
  const txt = await loadAyahs(n, riwaya);
  const cov = covered[n] || new Set();
  const total = ayahCount(s.number);
  if (session && !isTeacher()) await loadMyGoals();
  const mine = myGoals.some((g) => g.it[0] === n);
  const waiting = myWait.some((w) => w.n === n);

  const ayahsHtml = txt.ar.map((a, i) => {
    const num = i + 1;
    return `<div class="ayah ${cov.has(num) ? 'ok' : ''}" id="ayah-${num}">
      <div class="tools"><span class="n">${num}</span>
        <button data-play="${num}" aria-label="${esc(t('playAyah').replace('{a}', num))}">${t('play')}</button></div>
      <div class="body"><div class="quran ${riwaya === 'warsh' ? 'warsh' : ''}">${fixes[n] && fixes[n][num] ? markedWords(a, fixes[n][num].marks) : esc(a)}</div>
        ${lang === 'en' && riwaya === 'hafs' ? `<div class="trans">${esc(txt.en[i])}</div>` : ''}</div></div>`;
  }).join('');

  const fr = session ? freshness(n) : { due: [] };
  const dueFrom = fr.due.length ? fr.due[0] : null;
  const dueTo = fr.due.length ? fr.due[fr.due.length - 1] : null;
  const qp = new URLSearchParams(location.search);
  const clampA = (v, d) => { const x = parseInt(v, 10); return x >= 1 && x <= total ? x : d; };
  /* a student records only what the teacher opened: finished steps (to revise), the step they are on, own goals set by the teacher */
  const allowed = new Set();
  let defR = null;
  const student = session && !isTeacher();
  if (student) {
    const add = (a, b) => { for (let k = a; k <= b; k++) allowed.add(k); };
    const gs = goalsState();
    const open = gs.cur >= 0 ? (gs.list[gs.cur].steps.find((x) => x.state === 'prog') || gs.list[gs.cur].steps.find((x) => x.state !== 'done')) : null;
    gs.list.forEach((g) => g.steps.forEach((st) => { if (st.s === n && st.state === 'done') add(st.a, st.b); }));
    if (open && open.s === n) { add(open.a, open.b); defR = [open.missing, open.b]; }
    myGoals.forEach((g) => { if (g.it[0] === n) { const a = g.it[1] || 1, b = g.it[2] || total; add(a, b); if (!defR) defR = [a, b]; } });
    const fx = fixAyahs(n);
    fx.filter((a) => fixes[n][a].ok).forEach((a) => allowed.add(a));
    if (!defR && fx.length && allowed.has(fx[0])) { let b = fx[0]; while (fx.includes(b + 1) && allowed.has(b + 1)) b++; defR = [fx[0], b]; }
    [...cov].forEach((k) => allowed.add(k));
    if (!defR && allowed.size) { const l = [...allowed]; defR = dueFrom ? [dueFrom, dueTo] : [Math.min(...l), Math.max(...l)]; }
  }
  const okRange = (a, b) => { for (let k = a; k <= b; k++) if (!allowed.has(k)) return false; return true; };
  let rf = defR ? defR[0] : 1, rt = defR ? defR[1] : total;
  { const qa = parseInt(qp.get('from'), 10), qb = parseInt(qp.get('to'), 10); if (qa >= 1 && qb >= qa && qb <= total && (!student || okRange(qa, qb))) { rf = qa; rt = qb; } }
  const rangesText = () => { const l = [...allowed].sort((x, y) => x - y), out = []; let i = 0; while (i < l.length) { let j = i; while (l[j + 1] === l[j] + 1) j++; out.push(l[i] === l[j] ? l[i] : `${l[i]}\u2013${l[j]}`); i = j + 1; } return out.join(', '); };
  const dueBanner = dueFrom ? `<div class="duebanner">${esc(fr.again ? t('againBanner') : t('dueBanner').replace('{a}', dueFrom).replace('{b}', dueTo).replace('{d}', fr.days))}</div>` : '';

  const recPanel = session && isTeacher() ? '' : student && !allowed.size ? `
    <div class="card recpanel locked" id="recpanel">
      <h3>${ICONS.lock} ${t('recLockedTitle')}</h3>
      <p class="muted">${t('recLockedText')}</p>
      ${waiting ? `<p><b>${t('recWaiting')}</b></p>` : `<p><button class="primary" id="recask">${t('recAsk')}</button></p>`}
      <div id="recasked"></div>
    </div>` : session ? `
    <div class="card recpanel" id="recpanel">
      <h3>🎙 ${t('recordTitle')}</h3>
      ${dueBanner}
      <ol class="recsteps"><li>${t('rs1')}</li><li>${t('rs2')}</li><li>${t('rs3')}</li></ol>
      <p class="muted">${t('recordHelp')}</p>
      ${student ? `<div class="rangeline"><b id="rangetxt"></b>${allowed.size > 1 ? ` <button type="button" class="linkbtn" id="rchange">${t('recChange')}</button>` : ''}</div>
      <div id="rangebox" hidden><p class="muted small">${t('recAllowed').replace('{r}', rangesText())}</p>
        <div class="rangebox"><label>${t('fromAyah')} <input type="number" id="from" min="1" max="${total}" value="${rf}"></label>
          <label>${t('toAyah')} <input type="number" id="to" min="1" max="${total}" value="${rt}"></label></div></div>` : `<div class="rangebox"><label>${t('fromAyah')} <input type="number" id="from" min="1" max="${total}" value="${rf}"></label>
        <label>${t('toAyah')} <input type="number" id="to" min="1" max="${total}" value="${rt}"></label></div>`}
      <div class="row" style="margin-top:1rem">
        <button class="primary" id="recbtn">${t('record')}</button>
        <span id="rectimer" class="muted"></span>
      </div>
      <div class="levels" id="levels" aria-hidden="true">${'<i></i>'.repeat(28)}</div>
      <div id="recresult"></div>
    </div>` : `<div class="card center"><p>${t('loginToRecord')}</p>
      <a class="btn primary" href="/login">${t('login')}</a></div>`;

  const qOpen = !!qp.get('from');
  const tipsHtml = session && isTeacher() ? '' : `<details class="tips"><summary><span class="tipsic">${ICONS.bulb}</span>${t('tipsTitle')}</summary>
      <div class="tipgrid">${[['headphones', 1], ['book', 2], ['sprout', 3], ['bulb', 4], ['pen', 5]].map(([ic, k]) => `<div class="tip"><i>${ICONS[ic]}</i><div><b>${t('tip' + k + 'h')}</b><span>${t('tip' + k)}</span></div></div>`).join('')}</div></details>`;
  app.innerHTML = `
    <p><a class="backlink" href="/">${t('back')}</a></p>
    <div class="surahhead cmp">
      <div class="shtitle">
        <h1 class="sname"><span class="snum" aria-hidden="true"><b>${n}</b></span>
          <span class="stxt"><b>${esc(lang === 'ar' ? s.name.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '').replace(/\u0671/g, '\u0627') : s.englishName)}</b>${lang === 'ar' ? '' : `<small>${esc(s.englishNameTranslation)}</small>`}</span></h1>
        <div class="shpills">
          ${s.revelationType ? `<span class="pill ${s.revelationType === 'Medinan' ? 'md' : 'mk'}">${t(s.revelationType === 'Medinan' ? 'medinan' : 'meccan')}</span>` : ''}
          <span class="pill">${ayN(total)}</span>
          <span class="pill">${esc(t('inJuzN').replace('{n}', juzOf(n, 1) === juzOf(n, s.numberOfAyahs) ? juzOf(n, 1) : juzOf(n, 1) + '\u2013' + juzOf(n, s.numberOfAyahs)))}</span>
        </div>
      </div>
      <div class="shactions">
        <button class="primary" id="playall">${t('playAll')}</button>
        ${student ? `<button class="chipbtn" id="goalbtn" ${mine || waiting ? 'disabled' : ''}>${mine ? t('inMyGoals') : waiting ? t('goalWaitTitle') : t('addToGoals')}</button>` : ''}
        ${recPanel ? `<button class="recgo ${qOpen ? 'on' : ''}" id="recgo" aria-expanded="${qOpen}" aria-controls="recpanelwrap">${ICONS.mic}<span>${t('recGo')}</span></button>` : ''}
        <span class="recsel">${ICONS.headphones}<select id="reciter" aria-label="${esc(t('reciterLabel'))}">${recitersFor().map((r) => `<option value="${r.id}" ${r.id === currentReciter().id ? 'selected' : ''}>${esc(r[lang])}</option>`).join('')}</select></span>
        <div class="muted small" id="playmsg"></div>
      </div>
    </div>
    ${student && fixes[n] ? `<div class="card" id="fixcard"><b>${t('fxCard')}</b>: ${fixAyahs(n).map((a) => `<a href="#ayah-${a}">${esc(t('mkAyah').replace('{a}', a))}</a>`).join(' \u00b7 ')}</div>` : ''}
    ${tipsHtml}
    ${recPanel ? `<div id="recpanelwrap" ${qOpen ? '' : 'hidden'}>${recPanel}</div>` : ''}
    ${riwaya === 'warsh'
      ? (n !== 9 ? '<div class="basmala warsh">بِسْمِ اِ۬للهِ اِ۬لرَّحْمَٰنِ اِ۬لرَّحِيمِ</div>' : '')
      : (n !== 1 && n !== 9 ? '<div class="basmala">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>' : '')}
    <div class="card">${ayahsHtml}</div>
    ${(() => {
      const ord = orderedSurahs(), k = ord.findIndex((x) => x.number === n);
      const pv = ord[k - 1], nx = ord[k + 1];
      const nmS = (x) => esc(lang === 'ar' ? x.name : x.englishName);
      return `<nav class="surahnav">${pv ? `<a class="snav prev" href="/surah/${pv.number}"><span class="arr">\u2039</span><span><small>${t('prevS')}</small><b>${nmS(pv)}</b></span></a>` : '<span></span>'}
        ${nx ? `<a class="snav next" href="/surah/${nx.number}"><span><small>${t('nextS')}</small><b>${nmS(nx)}</b></span><span class="arr">\u203a</span></a>` : '<span></span>'}</nav>`;
    })()}
`;
  { const go = $('#recgo'), wrap = $('#recpanelwrap'); if (go && wrap) go.onclick = () => { const o = wrap.hidden; wrap.hidden = !o; go.classList.toggle('on', o); go.setAttribute('aria-expanded', String(o)); if (o) wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }; }
  if (location.hash.startsWith('#ayah-')) setTimeout(() => { const el = document.querySelector(location.hash); if (el) { el.scrollIntoView({ block: 'center' }); el.classList.add('flash'); } }, 120);

  if ($('#goalbtn')) $('#goalbtn').onclick = async () => { $('#goalbtn').disabled = true; if (!(await askGoal(n))) { alert(t('askErr')); $('#goalbtn').disabled = false; return; } $('#goalbtn').textContent = t('goalWaitTitle'); };
  if ($('#recask')) $('#recask').onclick = async () => { $('#recask').disabled = true; if (!(await askGoal(n))) { $('#recask').disabled = false; $('#recasked').innerHTML = `<div class="msg err">${t('askErr')}</div>`; return; } $('#recasked').innerHTML = `<div class="msg ok">${t('recAsked')}</div>`; if ($('#goalbtn')) { $('#goalbtn').disabled = true; $('#goalbtn').textContent = t('goalWaitTitle'); } };
  $$('[data-play]').forEach((b) => {
    b.onclick = () => {
      const a = parseInt(b.dataset.play, 10);
      if (player.audio && player.cur === a) togglePause(); else playAyah(n, a);
    };
  });
  $('#reciter').onchange = (e) => {
    store.set('reciter_' + riwaya, e.target.value);
    Object.keys(preloaded).forEach((k) => delete preloaded[k]);
    stopPlayback();
    $('#playmsg').textContent = '';
  };
  $('#playall').onclick = () => {
    if (player.audio) togglePause(); else playFrom(n, 1, total);
  };
  if (session) setupRecorder(n, total, student ? allowed : null);
  { const rtxt = $('#rangetxt'); if (rtxt) {
    const upd = () => { const x = parseInt($('#from').value, 10), y = parseInt($('#to').value, 10); rtxt.textContent = (x === y ? t('recLine1') : t('recLineN')).replace('{a}', x).replace('{b}', y); };
    upd(); $('#from').oninput = upd; $('#to').oninput = upd;
    const ch = $('#rchange'); if (ch) ch.onclick = () => { $('#rangebox').hidden = false; ch.style.display = 'none'; };
  } }
}

/* a tab left open overnight can hold an expired login token: refresh it before saving, and retry once */
async function freshAuth() {
  try {
    const { data } = await db.auth.getSession();
    const exp = data && data.session ? data.session.expires_at * 1000 : 0;
    if (!exp || exp - Date.now() < 90000) await db.auth.refreshSession();
  } catch (e) { /* the retry below handles it */ }
}
async function authRetry(fn) {
  let r = await fn();
  if (r && r.error) { try { await db.auth.refreshSession(); } catch (e) { /* ignore */ } await new Promise((ok) => setTimeout(ok, 600)); r = await fn(); }
  return r;
}

/* ---- recording format: iPhones and Macs use MP4 (they say they can record WebM, but often cannot play it). Windows and Android use WebM, their own reliable format; an iPhone that refuses it gets a repaired copy ---- */
function newRecorder(stream) {
  const bad = store.get('badfmt') || '', apple = /Apple/.test(navigator.vendor || '');
  const mp4 = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4'], webm = ['audio/webm;codecs=opus', 'audio/webm'];
  const list = apple ? [...mp4, ...webm] : [...webm, ...mp4];
  const can = (m) => { try { return MediaRecorder.isTypeSupported(m); } catch (e) { return false; } };
  for (const m of [...list.filter((x) => x !== bad), ...list.filter((x) => x === bad)].filter(can)) {
    try { const r = new MediaRecorder(stream, { mimeType: m, audioBitsPerSecond: m.includes('mp4') ? 96000 : 48000 }); r.asked = m; return r; } catch (e) { /* try the next one */ }
  }
  return new MediaRecorder(stream);
}
const blobOf = {};   // local preview address -> its recording, for the repair below
function recBlob(mr, chunks) {
  const type = (mr.mimeType || mr.asked || (chunks[0] && chunks[0].type) || 'audio/webm').split(';')[0];
  const blob = new Blob(chunks, { type }), url = URL.createObjectURL(blob);
  blobOf[url] = blob;
  return { blob, url };
}
async function decodeAudio(buf) {
  const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext, ctx = new OC(1, 1, 24000);
  return new Promise((ok, no) => { const p = ctx.decodeAudioData(buf, ok, no); if (p && p.catch) p.catch(no); });
}
async function isSilent(blob) {   // true only when it is certain that nothing was recorded (microphone muted, or the wrong one chosen)
  try { const d = (await decodeAudio(await blob.arrayBuffer())).getChannelData(0); for (let i = 0; i < d.length; i++) if (Math.abs(d[i]) > 0.004) return false; return d.length > 0; } catch (e) { return false; }
}
/* a recording this phone cannot play: decode it another way and give the player a plain WAV copy */
async function repairAudio(a) {
  const src = a.currentSrc || a.src;
  if (!src || a.dataset.fixed) return false;
  a.dataset.fixed = '1';
  let info = `player ${(a.error && a.error.code) || '-'}`;   // shown small under the player, so a screenshot tells what is wrong
  try {
    let type = blobOf[src] && blobOf[src].type;
    const buf = blobOf[src] ? await blobOf[src].arrayBuffer() : await fetch(src).then((r) => { if (!r.ok) throw new Error('file ' + r.status); type = r.headers.get('content-type'); return r.arrayBuffer(); });
    info += `, ${type || '?'}, ${buf.byteLength} bytes`;
    const au = await decodeAudio(buf);
    const n = au.length, chans = Array.from({ length: au.numberOfChannels }, (_, c) => au.getChannelData(c));
    if (!n) throw new Error('empty audio');
    const v = new DataView(new ArrayBuffer(44 + n * 2)), str = (o, x) => { for (let i = 0; i < x.length; i++) v.setUint8(o + i, x.charCodeAt(i)); };
    str(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, au.sampleRate, true); v.setUint32(28, au.sampleRate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) { let x = 0; for (const c of chans) x += c[i]; v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x / chans.length)) * 32767, true); }
    a.src = URL.createObjectURL(new Blob([v.buffer], { type: 'audio/wav' }));
    a.load();
    return true;
  } catch (e) { console.error('audio repair', e); a.dataset.why = `${info}, ${String((e && (e.name + ' ' + e.message)) || e).slice(0, 80)}`; return false; }
}
document.addEventListener('error', async (e) => {
  const a = e.target;
  if (!a || a.tagName !== 'AUDIO' || !a.controls || !a.getAttribute('src') || a.dataset.fixed) return;
  const ok = await repairAudio(a);
  if (ok) return;
  if (!a.nextElementSibling || !a.nextElementSibling.classList.contains('awhy')) a.insertAdjacentHTML('afterend', `<p class="awhy muted small">${t('audioBad')}<br><bdi>${esc(a.dataset.why || '')}</bdi></p>`);
  a.dispatchEvent(new CustomEvent('unplayable'));
}, true);

/* ---- recorder ---- */
function setupRecorder(n, total, allowed) {
  if (!$("#recbtn")) return;   // teachers and visitors have no recording panel
  let mr = null, stream = null, chunks = [], blob = null, timer = null, secs = 0;
  const btn = $('#recbtn'), result = $('#recresult'), timerEl = $('#rectimer');

  const fmt = (x) => `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`;

  btn.onclick = async () => {
    if (mr && mr.state === 'recording') { mr.stop(); return; }
    if (unsentRec && !confirm(t('recReplace'))) return;
    unsentRec = false;
    result.innerHTML = '';
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (e) {
      result.innerHTML = `<div class="msg err">${t('micDenied')}</div>`;
      return;
    }
    stopPlayback();
    startLevels(stream);
    mr = newRecorder(stream);
    chunks = [];
    mr.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    mr.onstop = () => {
      clearInterval(timer);
      stopLevels();
      btn.classList.remove('recording');
      stream.getTracks().forEach((tr) => tr.stop());
      const failed = (e) => {   // never let a recording that cannot be heard reach the teacher
        store.set('badfmt', mr.asked || ''); unsentRec = false; btn.textContent = t('record');
        result.innerHTML = `<div class="msg err">${t('recBroken')}<br><small><bdi>${esc((e && e.target && e.target.dataset.why) || `${blob ? blob.size : 0} bytes, ${mr.asked || ''}`)}</bdi></small></div>`;
      };
      const made = recBlob(mr, chunks), url = made.url;
      blob = made.blob; timerEl.innerHTML = '';
      if (blob.size < 200) { failed(); return; }
      unsentRec = true;
      btn.textContent = t('rerecord');
      timerEl.innerHTML = '';
      result.innerHTML = `<audio controls src="${url}" style="width:100%;margin:1rem 0"></audio>
        <div class="row"><button class="primary" id="sendbtn">${t('submit')}</button><button class="danger" id="discardbtn" type="button">${t('deleteRec')}</button></div><div id="sendmsg"></div>`;
      $('audio', result).addEventListener('unplayable', failed);
      isSilent(blob).then((q) => { if (q && $('#sendmsg') && blob === made.blob) $('#sendmsg').innerHTML = `<div class="msg err">${t('recSilent')}</div>`; });
      $('#sendbtn').onclick = send;
      $('#discardbtn').onclick = () => { unsentRec = false; blob = null; chunks = []; result.innerHTML = ''; btn.textContent = t('record'); };
    };
    mr.start();
    btn.classList.add('recording');
    secs = 0;
    btn.textContent = t('stopRec');
    timerEl.innerHTML = `<span class="recdot"></span>0:00`;
    timer = setInterval(() => { secs++; timerEl.innerHTML = `<span class="recdot"></span>${fmt(secs)}`; }, 1000);
  };

  async function send() {
    const from = parseInt($('#from').value, 10), to = parseInt($('#to').value, 10);
    const msg = $('#sendmsg'), sb = $('#sendbtn');
    if (!(from >= 1 && to >= from && to <= total)) { msg.innerHTML = `<div class="msg err">${t('fromAyah')} / ${t('toAyah')}</div>`; return; }
    if (allowed) {
      for (let k = from; k <= to; k++) if (!allowed.has(k)) { msg.innerHTML = `<div class="msg err">${t('recNotOpen')}</div>`; return; }
    }
    sb.disabled = true; sb.textContent = t('sending');
    try {
      await freshAuth();
      if (allowed) {   // a student can have only a few recordings waiting at once
        const w = await db.from('recordings').select('id', { count: 'exact', head: true }).eq('student_id', session.user.id).eq('status', 'pending');
        if ((w.count || 0) >= CONFIG.MAX_PENDING) { sb.disabled = false; sb.textContent = t('submit'); msg.innerHTML = `<div class="msg err">${t('recLimit').replace('{n}', CONFIG.MAX_PENDING)}</div>`; return; }
      }
      const ext = (blob.type || '').includes('mp4') ? 'm4a' : 'webm';
      const path = `${session.user.id}/${Date.now()}.${ext}`;
      const up = await authRetry(() => db.storage.from('recordings').upload(path, blob, { contentType: blob.type || 'audio/webm' }));
      if (up.error) throw up.error;
      const row = {
        student_id: session.user.id, surah_number: n, from_ayah: from, to_ayah: to, audio_path: path,
        ...(riwaya === 'warsh' ? { riwaya: 'warsh' } : {}),
      };
      let isRev = true; for (let k = from; k <= to; k++) if (!(covered[n] && covered[n].has(k))) { isRev = false; break; }   // already approved before = a revision
      let ins = await authRetry(() => db.from('recordings').insert(isRev ? { ...row, is_revision: true } : row));
      if (ins.error && isRev) ins = await db.from('recordings').insert(row);   // before add-revision.sql was run
      if (ins.error) throw ins.error;
      result.innerHTML = `<div class="msg ok">${t('submitted')} <a href="/mine">${t('mine')}</a></div>`;
      btn.textContent = t('record');
      blob = null; unsentRec = false;
    } catch (e) {
      console.error(e);
      sb.disabled = false; sb.textContent = t('submit');
      const why = String((e && (e.message || e.error_description)) || e || '');
      const live = await db.auth.getSession().then((r) => !!(r.data && r.data.session), () => true);
      const authBad = !live || (e && (e.status === 401 || e.statusCode === '401' || e.statusCode === 401)) || /jwt|token|not authenticated/i.test(why);
      if (/limit: 5/.test(why)) { msg.innerHTML = `<div class="msg err">${t('recLimit').replace('{n}', CONFIG.MAX_PENDING)}</div>`; return; }
      if (/not open yet/.test(why)) { msg.innerHTML = `<div class="msg err">${t('recNotOpen')}</div>`; return; }
      msg.innerHTML = `<div class="msg err">${authBad ? `${t('sessionGone')} <a href="/login" target="_blank" rel="noopener">${t('login')}</a>` : t('errGeneric')}<br><small>${esc(why.slice(0, 140))}</small></div>`;
    }
  }
}

/* ---- password eye (show / hide) ---- */
const EYE = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';

function pwInput(id, autocomplete) {
  return `<div style="position:relative">
    <input id="${id}" type="password" required autocomplete="${autocomplete}" style="padding-inline-end:2.8rem">
    <button type="button" class="pwtoggle" data-for="${id}" aria-label="${t('showPass')}" title="${t('showPass')}"
      style="position:absolute;inset-inline-end:.3rem;top:50%;transform:translateY(-50%);background:none;border:0;padding:.35rem .5rem;line-height:0;color:var(--muted)">${EYE}</button>
  </div>`;
}

function wirePwToggles() {
  $$('.pwtoggle').forEach((b) => {
    b.onclick = () => {
      const inp = document.getElementById(b.dataset.for);
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      b.innerHTML = show ? EYE_OFF : EYE;
      const label = show ? t('hidePass') : t('showPass');
      b.setAttribute('aria-label', label);
      b.title = label;
    };
  });
}

/* ---- login / signup ---- */
function viewAuth(mode) {
  const app = $('#app');
  const signup = mode === 'signup';
  const side = signup ? 'S' : 'L';
  app.innerHTML = `
    <div class="authwrap">
      <aside class="authside">
        <a class="authlogo" href="/">${LOGO}${LOGONAME}</a>
        <div class="authverse"><p class="av-ar">وَرَتِّلِ ٱلْقُرْءَانَ تَرْتِيلًا</p>${lang === 'en' ? `<p class="av-tr">${t('authVerseTr')}</p>` : ''}<p class="av-ref">${t('authVerseRef')}</p></div>
        <ul class="authpts"><li>${t('authPt1')}</li><li>${t('authPt2')}</li><li>${t('authPt3')}</li></ul>
      </aside>
      <div class="card authbox">
        <a class="authlogo" href="/">${LOGO}${LOGONAME}</a>
        <h1 class="authh">${signup ? t('signup') : t('login')}</h1>
        ${CONFIG.GOOGLE_LOGIN ? `<button type="button" class="googlebtn" id="gbtn"><svg class="gicon" version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path><path fill="none" d="M0 0h48v48H0z"></path></svg>${t('authGoogle')}</button><div class="author"><span>${t('authOr')}</span></div>` : ''}
        <form id="authform" novalidate>
          ${signup ? `<label for="fn">${t('fullName')}</label><input id="fn" required autocomplete="name"><div class="ferr" id="e_fn"></div>` : ''}
          <label for="em">${t('email')}</label><input id="em" type="email" required autocomplete="email" ${signup ? '' : 'autofocus'}><div class="ferr" id="e_em"></div>
          <div class="${signup ? 'pwrow' : ''}"><div><label for="pw">${t('password')}</label>${pwInput('pw', signup ? 'new-password' : 'current-password')}<div class="ferr" id="e_pw"></div>
          ${signup ? `<p class="small muted passhint" style="margin:.2rem 0 0">${t('passHint')}</p>` : ''}</div>
          ${signup ? `<div><label for="pw2">${t('passConfirm')}</label>${pwInput('pw2', 'new-password')}<div class="ferr" id="e_pw2"></div></div>` : ''}</div>
          ${signup ? '' : `<p class="small" style="margin:.4rem 0 0"><a href="/forgot">${t('forgot')}</a></p>`}
          <div id="authmsg"></div>
          <p><button class="primary" style="width:100%" id="authbtn"><span class="spin" aria-hidden="true"></span><span class="btxt">${signup ? t('signup') : t('login')}</span></button></p>
          ${signup ? `<p class="center muted small">${t('agreePre')} <a href="/terms">${t('terms')}</a> ${t('agreeAnd')} <a href="/privacy">${t('privacy')}</a>.<br>${t('agreeMinor')}</p>` : ''}
        </form>
        <p class="center muted">${signup ? t('haveAccount') : t('noAccount')}
          <a href="/${signup ? 'login' : 'signup'}">${signup ? t('login') : t('signup')}</a></p>
      </div>
    </div>`;
  wirePwToggles();
  if ($('#gbtn')) $('#gbtn').onclick = async () => {
    const { error } = await googleLogin();
    if (error) $('#authmsg').innerHTML = `<div class="msg err">${esc(error.message)}</div>`;
  };
  $('#authform').onsubmit = async (e) => {
    e.preventDefault();
    const email = $('#em').value.trim(), password = $('#pw').value;
    const msg = $('#authmsg'), btn = $('#authbtn');
    msg.innerHTML = ''; $$('.ferr').forEach((x) => { x.textContent = ''; }); $$('#authform input').forEach((x) => x.classList.remove('bad'));
    const bad = (id, m) => { $('#e_' + id).textContent = m; $('#' + id).classList.add('bad'); };
    let ok = true;
    if (signup && !$('#fn').value.trim()) { bad('fn', t('errName')); ok = false; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { bad('em', t('errEmail')); ok = false; }
    if (!password) { bad('pw', t('passMin')); ok = false; }
    else if (signup && password.length < 8) { bad('pw', t('passMin')); ok = false; }
    else if (signup && $('#pw2').value !== password) { bad('pw2', t('passMismatch')); ok = false; }
    if (!ok) { const f = $('#authform .bad'); if (f) f.focus(); return; }
    btn.disabled = true; btn.classList.add('busy'); $('#authbtn .btxt').textContent = signup ? t('creating') : t('signingIn');
    let res;
    if (signup) {
      res = await db.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + '/confirmed', data: { full_name: $('#fn').value.trim() } } });
    } else {
      res = await db.auth.signInWithPassword({ email, password });
    }
    btn.disabled = false; btn.classList.remove('busy'); $('#authbtn .btxt').textContent = signup ? t('signup') : t('login');
    if (res.error) {
      const m = res.error.message || '';
      const friendly = /seconds|rate limit|too many/i.test(m) ? t('authWait') : /invalid login/i.test(m) ? t('authBad') : /not confirmed/i.test(m) ? t('authUnconf') : m;
      msg.innerHTML = `<div class="msg err">${esc(friendly)}</div>`;
      if (/seconds|rate limit|too many/i.test(m)) cooldown(btn, msg, waitSecs(m));
      return;
    }
    if (signup && !res.data.session) { msg.innerHTML = `<div class="msg ok">${t('checkEmail')}</div>`; return; }
    location.assign('/');
  };
}

/* ---- privacy policy ---- */
const PRIVACY = {
  en: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 2026',
    sections: [
      { h: 'What Huffaz is', p: 'Huffaz is a platform where students read the Quran, listen to recitation, record their memorization, and have it reviewed by a teacher.' },
      { h: 'What we collect', list: [
        'Your full name and email address, and your phone number if you choose to add it in your profile (only your teacher can see it).',
        'Your password. It is stored in scrambled (hashed) form by our login provider, and we cannot read it.',
        'The audio recordings you choose to send, together with the surah and ayah range, the date, and the teacher\'s review (status and note).',
        'Payment notices: the plan, the method, the reference you type and the screenshot you upload.',
        'For family accounts, the name of each child you add.',
        'Your call bookings, your teacher\'s private notes about your progress, and messages sent through the Contact page.',
        'Technical data kept in your browser so that you stay logged in and keep your language choice.',
      ] },
      { h: 'Who can hear your recordings', p: 'Only you and the teachers and administrators of Huffaz. Recordings are private: they are not public and are not shown to other students. The links used to play them expire after about an hour.' },
      { h: 'How we use your data', p: 'Only to run the service: so teachers can review your recordings, so you can see your progress, to confirm payments and arrange calls, and to send emails about your account (confirming your email, resetting your password, reviews, payments and renewal reminders). We do not sell your data, show ads, or use it for marketing.' },
      { h: 'Services we use', p: 'Supabase (accounts, database and audio storage), Vercel (hosting) Resend (emails) and, if you choose it, Google (login). These companies keep data outside Morocco. Your browser also loads the Quran text from alquran.cloud, the recitation audio from everyayah.com, some files from jsDelivr and fonts from Google Fonts, so those services can see your IP address, as with any website.' },
      { h: 'Cookies and tracking', p: 'We do not use advertising or analytics trackers. The site stores in your browser only what is needed for logging in and for your language choice.' },
      { h: 'How long we keep it', p: 'For as long as your account exists.' },
      { h: 'Your choices', p: 'You can ask us at any time to show you, correct or delete your account and recordings by writing to {email}.' },
      { h: 'Children', p: 'If you are under 18, a parent or guardian must create or approve your account. A parent can add children to their own account; each child has a separate profile, and emails about a child go to the parent. Parents can ask us at any time to show, correct or delete their child\'s account and recordings.' },
      { h: 'Changes', p: 'We may update this page. The date at the top shows the latest version.' },
    ],
  },
  ar: {
    title: 'سياسة الخصوصية',
    updated: 'آخر تحديث: ديسمبر 2026',
    sections: [
      { h: 'ما هو موقع حُفَّاظ', p: 'حُفَّاظ منصة يقرأ فيها الطلاب القرآن الكريم، ويستمعون إلى التلاوة، ويسجّلون حفظهم، ثم يراجعه معلم.' },
      { h: 'البيانات التي نجمعها', list: [
        'اسمك الكامل وبريدك الإلكتروني، ورقم هاتفك إن اخترت إضافته في ملفك الشخصي (لا يراه إلا معلّمك).',
        'كلمة المرور. تُحفظ بصيغة مشفّرة لدى مزوّد تسجيل الدخول، ولا نستطيع قراءتها.',
        'التسجيلات الصوتية التي تختار إرسالها، مع السورة ونطاق الآيات والتاريخ ومراجعة المعلم (الحالة والملاحظة).',
        'إشعارات الدفع: الباقة، وطريقة الدفع، والمرجع الذي تكتبه، وصورة الإيصال التي ترفعها.',
        'في حسابات العائلة: اسم كل طفل تضيفه.',
        'حجوزات المكالمات، وملاحظات معلمك الخاصة عن تقدّمك، والرسائل المرسلة من صفحة «تواصل معنا».',
        'بيانات تقنية تُحفظ في متصفحك لإبقائك مسجّلًا للدخول ولحفظ اختيار اللغة.',
      ] },
      { h: 'من يستطيع سماع تسجيلاتك', p: 'أنت فقط ومعلمو حُفَّاظ ومسؤولوه. التسجيلات خاصة: ليست عامة ولا تُعرض على الطلاب الآخرين. وروابط الاستماع إليها تنتهي صلاحيتها بعد نحو ساعة.' },
      { h: 'كيف نستخدم بياناتك', p: 'فقط لتشغيل الخدمة: ليراجع المعلمون تسجيلاتك، وليظهر لك تقدّمك، ولتأكيد الدفع وترتيب المكالمات، ولإرسال الرسائل الخاصة بحسابك (تأكيد البريد، واستعادة كلمة المرور، ونتائج المراجعة، والدفع، والتذكير بالتجديد). لا نبيع بياناتك، ولا نعرض إعلانات، ولا نستخدمها للتسويق.' },
      { h: 'الخدمات التي نستعين بها', p: 'Supabase (الحسابات وقاعدة البيانات وتخزين الصوت)، وVercel (الاستضافة)، وResend (رسائل البريد)، وGoogle إن اخترت تسجيل الدخول به. وتحفظ هذه الشركات البيانات خارج المغرب. كما يحمّل متصفحك نص القرآن من alquran.cloud والتلاوة من everyayah.com وبعض الملفات من jsDelivr والخطوط من Google Fonts، لذلك قد ترى هذه الخدمات عنوان IP الخاص بك، كما يحدث في أي موقع.' },
      { h: 'ملفات تعريف الارتباط والتتبّع', p: 'لا نستخدم أدوات تتبّع إعلانية أو تحليلية. يحفظ الموقع في متصفحك فقط ما يلزم لتسجيل الدخول واختيار اللغة.' },
      { h: 'مدة الاحتفاظ بالبيانات', p: 'ما دام حسابك قائمًا.' },
      { h: 'خياراتك', p: 'يمكنك في أي وقت أن تطلب الاطّلاع على حسابك وتسجيلاتك أو تصحيحها أو حذفها بمراسلتنا على {email}.' },
      { h: 'الأطفال', p: 'إن كان عمرك أقل من 18 عامًا فيجب أن ينشئ حسابك أحد والديك أو وليّ أمرك، أو يوافق عليه. ويمكن للوالد أن يضيف أطفاله إلى حسابه، ولكل طفل ملف مستقل، وتُرسل الرسائل الخاصة بالطفل إلى الوالد. ويمكن للوالدين في أي وقت أن يطلبوا الاطّلاع على حساب طفلهم وتسجيلاته أو تصحيحها أو حذفها.' },
      { h: 'التغييرات', p: 'قد نحدّث هذه الصفحة، والتاريخ في أعلاها يوضح آخر نسخة.' },
    ],
  },
};

function viewProfile() {
  const em = isChild() ? '' : ((session.user && session.user.email) || '');
  const nm = (profile && profile.full_name) || '';
  const ph = (profile && profile.phone) || '';
  const teacher = isTeacher();
  const dark = currentTheme() === 'dark';
  const subTxt = teacher ? '' : (hasAccess() && sub
    ? `<b>${t(sub.plan)}</b> \u00b7 ${esc(t('payActive').replace('{d}', fmtDate(sub.paid_until)))}`
    : esc(t('profSubNone')));
  $('#app').innerHTML = `
    <div class="profile">
      <div class="card profhead">
        <span class="avatar big">${esc((nm || em).trim().charAt(0).toUpperCase())}</span>
        <div><h1 id="phname">${esc(nm || em)}</h1><div class="muted"><bdi>${esc(em)}</bdi></div>${teacher ? `<span class="badge">${t('profTeacher')}</span>` : ''}</div>
      </div>
      <div class="card" id="fld_name">
        <h3>${t('profName')}</h3>
        <div class="fldview"><span id="v_name">${nm ? esc(nm) : '<span class="muted">\u2014</span>'}</span><button type="button" class="penbtn" data-edit="name" aria-label="${esc(t('profEdit'))}" title="${esc(t('profEdit'))}">${PEN}</button></div>
      </div>
      ${teacher || isChild() ? '' : `<div class="card" id="fld_phone">
        <h3>${t('profPhone')}</h3>
        <div class="fldview"><span id="v_phone">${ph ? `<bdi>${esc(ph)}</bdi>` : `<span class="muted">${t('profPhoneNone')}</span>`}</span><button type="button" class="penbtn" data-edit="phone" aria-label="${esc(t('profEdit'))}" title="${esc(t('profEdit'))}">${PEN}</button></div>
        <p class="small muted" style="margin:.4rem 0 0">${t('profPhoneHint')}</p>
      </div>`}
      ${isChild() ? '' : `<div class="card">
        <h3>${t('profEmail')}</h3>
        <p style="margin:.2rem 0 0"><bdi>${esc(em)}</bdi></p>
      </div>
      <div class="card">
        <h3>${t('profPass')}</h3>
        <p class="muted" style="margin-top:0">${t('profPassText')}</p>
        <p><button id="passbtn">${t('profPassBtn')}</button></p><div id="passmsg"></div>
      </div>`}
      ${teacher ? '' : `<div class="card">
        <h3>${t('profSub')}</h3>
        <p style="margin-top:0">${subTxt}</p>
        <p><a class="btn" href="/pay">${t('profSubGo')}</a></p>
      </div>`}
      ${teacher ? '' : `<div class="card" id="famcard"><h3>${t('famCard')}</h3>
        <p class="muted" style="margin-top:0">${isChild() ? t('famManaged') : t('famCardSub')}</p>
        ${family.length > 1 ? famRowsHtml() : ''}${isChild() ? '<div id="fammsg" aria-live="polite"></div>' : famAddHtml()}</div>`}
      <div class="card">
        <h3>${t('profPrefs')}</h3>
        <div class="profrow"><span>${t('profLang')}</span><button id="plang">${lang === 'ar' ? 'English' : 'العربية'}</button></div>
        <div class="profrow"><span>${t('darkLabel')}</span><button id="ptheme">${dark ? t('profOn') : t('profOff')}</button></div>
      </div>
      <div class="card" id="phoneprof"><h3>${t('phCard')}</h3></div>
      ${teacher ? `<div class="card"><h3>${t('bkpTitle')}</h3><p class="muted" style="margin-top:0">${t('bkpText')}</p>
        <p class="row" style="gap:.6rem"><button class="primary" id="bkpbtn">${t('bkpBtn')}</button><button id="bkpcsv">${t('bkpCsv')}</button></p>
        <p class="small muted">${t('bkpNote')}</p><div id="bkpmsg" aria-live="polite"></div></div>` : ''}
      <p><button id="plogout" class="primary">${t('logout')}</button></p>
      ${teacher ? '' : `<div class="card danger">
        <h3>${t('profDelT')}</h3>
        ${!isChild() && family.length > 1 ? `<p class="muted" style="margin:0 0 .8rem">${t('famDelFirst')}</p><p style="margin:0"><a class="btn small" href="/who">${t('famSwitch')}</a></p>` : `<p class="muted" style="margin-top:0">${t('profDelText')}</p>
        <div id="delarea"><button id="delbtn" class="dangerbtn">${t('profDelBtn')}</button></div>`}
      </div>`}
    </div>`;

  wireFamRows();
  wireFamAdd();
  fillPhone();
  const FIELDS = {
    name: { rpc: 'set_my_name', arg: 'new_name', key: 'full_name', max: 80, req: true, type: 'text', ac: 'name' },
    phone: { rpc: 'set_my_phone', arg: 'new_phone', key: 'phone', max: 30, req: false, type: 'tel', ac: 'tel' },
  };
  $$('.penbtn').forEach((pb) => {
    pb.onclick = () => {
      const k = pb.dataset.edit, F = FIELDS[k], box = $('#fld_' + k), cur = (profile && profile[F.key]) || '';
      const view = box.querySelector('.fldview');
      view.outerHTML = `<form class="fldedit" id="f_${k}"><input id="i_${k}" type="${F.type}" maxlength="${F.max}" value="${esc(cur)}" autocomplete="${F.ac}" ${k === 'phone' ? 'inputmode="tel" placeholder="+212 6XX XXX XXX" dir="ltr"' : ''}>
        <div class="fldbtns"><button class="primary" type="submit">${t('profSave')}</button><button type="button" class="fcancel">${t('profCancel')}</button></div><div class="fmsg"></div></form>`;
      const f = $('#f_' + k); $('#i_' + k).focus();
      f.querySelector('.fcancel').onclick = () => viewProfile();
      f.onsubmit = async (e) => {
        e.preventDefault();
        const v = $('#i_' + k).value.trim(), msg = f.querySelector('.fmsg');
        if (F.req && !v) { msg.innerHTML = `<div class="msg err">${t('errName')}</div>`; return; }
        if (k === 'phone' && v && !/^[0-9+()\s.-]{6,30}$/.test(v)) { msg.innerHTML = `<div class="msg err">${t('profPhoneBad')}</div>`; return; }
        f.querySelector('.primary').disabled = true;
        const { error } = await db.rpc(F.rpc, { [F.arg]: v });
        if (error) { console.error(error); f.querySelector('.primary').disabled = false; msg.innerHTML = `<div class="msg err">${t('errGeneric')}</div>`; return; }
        if (profile) profile[F.key] = v || null;
        renderHeader();
        viewProfile();
      };
    };
  });
  if ($('#passbtn')) $('#passbtn').onclick = async () => {
    const b = $('#passbtn'), msg = $('#passmsg');
    b.disabled = true;
    const { error } = await db.auth.resetPasswordForEmail(em, { redirectTo: location.origin + '/reset' });
    b.disabled = false;
    msg.innerHTML = error ? `<div class="msg err">${t('errGeneric')}</div>` : `<div class="msg ok">${t('resetSent')}</div>`;
  };
  $('#plang').onclick = () => $('#langbtn').click();
  $('#ptheme').onclick = () => toggleTheme();
  const bkpKey = { subscriptions: ['student_id'], teacher_notes: ['student_id'], surah_revisions: ['student_id', 'surah_number'], memorized_claims: ['student_id', 'riwaya', 'surah_number'], placement_calls: ['student_id'], test_accounts: ['student_id'], app_settings: ['key'] };
  const bkpFetch = async (table) => {   // a fixed order, so no row is skipped or saved twice
    const { data, error } = await fetchAll(() => (bkpKey[table] || ['id']).reduce((x, k) => x.order(k), db.from(table).select('*')));
    if (error) throw new Error(table + ': ' + error.message);
    return data;
  };
  const bkpSave = (name, text, type) => {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };
  const bkpRun = async (btn, work) => {
    const msg = $('#bkpmsg'), lbl = btn.textContent;
    btn.disabled = true; btn.textContent = t('bkpBusy'); msg.textContent = '';
    try { const problems = await work(); msg.innerHTML = `<div class="msg ok">${t('bkpDone')}</div>` + (problems.length ? `<p class="muted small">${t('bkpErr')}${esc(problems.join(', '))}</p>` : ''); }
    catch (e) { msg.innerHTML = `<div class="msg err">${esc(e.message || String(e))}</div>`; }
    btn.disabled = false; btn.textContent = lbl;
  };
  const stamp = () => new Date().toISOString().slice(0, 10);
  if ($('#bkpbtn')) $('#bkpbtn').onclick = (ev) => bkpRun(ev.currentTarget, async () => {
    const tables = ['profiles', 'subscriptions', 'payment_requests', 'recordings', 'call_log', 'call_slots', 'goal_sets', 'goal_journeys', 'my_goals', 'teacher_notes', 'surah_revisions', 'manual_payments', 'test_accounts', 'memorized_claims', 'call_checks', 'placement_calls', 'contact_messages', 'app_settings'];
    const out = { exported_at: new Date().toISOString(), site: 'hifzreview.com' }, problems = [];
    for (const tb of tables) { try { out[tb] = await bkpFetch(tb); } catch (e) { if (!['goal_journeys', 'manual_payments', 'test_accounts', 'memorized_claims', 'call_checks', 'placement_calls'].includes(tb)) problems.push(tb); out[tb] = []; } }   // goal_journeys exists only after add-journeys.sql, the call tables after add-call-checks.sql
    bkpSave('huffaz-backup-' + stamp() + '.json', JSON.stringify(out, null, 1), 'application/json');
    return problems;
  });
  if ($('#bkpcsv')) $('#bkpcsv').onclick = (ev) => bkpRun(ev.currentTarget, async () => {
    const rows = await bkpFetch('profiles');
    const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))];
    const cell = (v) => { const s = v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v).replace(/^[=+\-@\t\r]/, "'$&"); return '"' + s.replace(/"/g, '""') + '"'; };
    const csv = '\ufeff' + [cols.map(cell).join(',')].concat(rows.map((r) => cols.map((c) => cell(r[c])).join(','))).join('\r\n');
    bkpSave('huffaz-students-' + stamp() + '.csv', csv, 'text/csv;charset=utf-8');
    return [];
  });
  $('#plogout').onclick = async () => { await fullSignOut(); location.assign('/'); };

  if ($('#delbtn')) $('#delbtn').onclick = () => {
    const confirmTxt = isChild() ? ((profile && profile.full_name) || '') : em;
    $('#delarea').innerHTML = `<label for="delem">${t(isChild() ? 'famDelType' : 'profDelType')}</label><input id="delem" type="${isChild() ? 'text' : 'email'}" autocomplete="off" placeholder="${esc(confirmTxt)}">
      <p class="row" style="gap:.6rem"><button id="delyes" class="dangerbtn" disabled>${t('profDelYes')}</button><button id="delno">${t('profCancel')}</button></p><div id="delmsg"></div>`;
    $('#delem').oninput = () => { $('#delyes').disabled = !confirmTxt || $('#delem').value.trim().toLowerCase() !== confirmTxt.toLowerCase(); };
    $('#delno').onclick = () => viewProfile();
    $('#delyes').onclick = async () => {
      $('#delyes').disabled = true; $('#delno').disabled = true;
      try {
        for (const bucket of ['recordings', 'proofs']) {
          for (let round = 0; round < 50; round++) {
            const { data: files, error: e1 } = await db.storage.from(bucket).list(session.user.id, { limit: 100 });
            if (e1) throw e1;
            if (!files || !files.length) break;
            const { data: gone, error: e2 } = await db.storage.from(bucket).remove(files.map((f) => `${session.user.id}/${f.name}`));
            if (e2) throw e2;
            if (!gone || !gone.length) throw new Error('files could not be deleted in ' + bucket);
          }
        }
        const { error } = await db.rpc('delete_my_account');
        if (error) throw error;
      } catch (e) { console.error(e); $('#delno').disabled = false; $('#delmsg').innerHTML = `<div class="msg err">${t('errGeneric')}</div>`; return; }
      if (isChild()) {
        const root = family.find((m) => m.is_root);
        if (root && await famSwitch(root.id, true)) return;   // back to the family screen
        location.assign('/login'); return;
      }
      try { await fullSignOut(); } catch (e) { /* account is already gone */ }
      location.assign('/');
    };
  };
}

function viewConfirmed() {
  history.replaceState(null, '', '/confirmed');   // drop the ?code=... part of the email link
  const inn = !!session;
  if (LINK_ERROR && !inn) {
    $('#app').innerHTML = `<div class="card confirmbox"><h1>${t('confBadT')}</h1><p class="muted">${t('confBadP')}</p><p><a class="btn primary" href="/login">${t('login')}</a></p></div>`;
    return;
  }
  const to = inn ? (hasAccess() ? '/' : '/pay') : '/login';
  $('#app').innerHTML = `<div class="card confirmbox">
    <div class="okmark"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" stroke-width="3"/><path d="M15 27l8 8 15-17" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    <h1>${t('confTitle')}</h1>
    <p class="muted">${t(inn ? 'confTextIn' : 'confTextOut')}</p>
    <p><a class="btn primary" href="${to}">${t(inn ? (hasAccess() ? 'confHome' : 'confPlan') : 'login')}</a></p>
    ${inn && !hasAccess() ? `<p class="small muted">${t('confNote')}</p>` : ''}
  </div>`;
}

function viewCredits() {
  const src = [
    ['book', 'crTextT', 'crTextD', 'alquran.cloud', 'https://alquran.cloud'],
    ['list', 'crWarshT', 'crWarshD', 'qurancomplex.gov.sa', 'https://qurancomplex.gov.sa'],
    ['headset', 'crAudioT', 'crAudioD', 'everyayah.com', 'https://everyayah.com'],
    ['help', 'crFontsT', 'crFontsD', 'fonts.google.com', 'https://fonts.google.com'],
  ];
  $('#app').innerHTML = `<h1>${t('creditsLink')}</h1><p class="muted">${t('crIntro')}</p>
    <div class="crgrid">${src.map((c) => `<section class="card crcard"><i class="ico ic-${c[0]}">${ICONS[c[0]]}</i>
      <div><h3>${t(c[1])}</h3><p>${t(c[2])}</p><a href="${c[4]}" target="_blank" rel="noopener"><bdi>${c[3]}</bdi></a></div></section>`).join('')}</div>
    <section class="card"><h3>${t('crAccT')}</h3><p>${t('crAcc')}</p><a class="btn small" href="/contact">${t('crReport')}</a></section>
    <section class="card orn crnote"><h3>${t('crNoteT')}</h3><p>${t('crNote')}</p><p class="crsign">${t('crSign')}</p></section>`;
}

function viewPrivacy() {
  const P = PRIVACY[lang] || PRIVACY.en;
  const mail = `<a href="mailto:${esc(CONFIG.CONTACT_EMAIL)}">${esc(CONFIG.CONTACT_EMAIL)}</a>`;
  const body = P.sections.map((s) =>
    `<h3>${esc(s.h)}</h3>` +
    (s.p ? `<p>${esc(s.p).replace('{email}', mail)}</p>` : '') +
    (s.list ? `<ul>${s.list.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : '')
  ).join('');
  $('#app').innerHTML = `<div class="card"><h2>${esc(P.title)}</h2>
    <p class="muted small">${esc(P.updated)}</p>${body}
</div>`;
}

function viewTerms() {
  const P = TERMS[lang] || TERMS.en;
  const mail = `<a href="mailto:${esc(CONFIG.CONTACT_EMAIL)}">${esc(CONFIG.CONTACT_EMAIL)}</a>`;
  const body = P.sections.map((s) =>
    `<h3>${esc(s.h)}</h3>` +
    (s.p ? `<p>${esc(s.p).replace('{email}', mail)}</p>` : '') +
    (s.list ? `<ul>${s.list.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : '')
  ).join('');
  $('#app').innerHTML = `<div class="card"><h1 class="legalh">${esc(P.title)}</h1>
    <p class="muted small">${esc(P.updated)}</p>${body}
</div>`;
}

const TERMS = {
  en: {
    title: 'Terms of Use',
    updated: 'Last updated: December 2026',
    sections: [
      { h: 'Using Huffaz', p: 'Huffaz helps you memorize and revise the Quran: you read, listen, record yourself, and a teacher reviews your recordings. Please give true information when you sign up, keep your password private, and use one account per person.' },
      { h: 'Age', p: 'If you are under 18, a parent or guardian must create or approve the account, and by doing so agrees to these terms for the child.' },
      { h: 'Plans and payment', list: [
        'There are two monthly plans, Silver and Gold. The prices are shown on the Plans page.',
        'You pay by one of the methods listed on the payment page. Your account opens once your payment is confirmed.',
        'Nothing renews by itself. If you do not pay for the next month, your access pauses. Your recordings and progress stay saved, and everything returns when you pay again.',
        'Several children can use one login. Each child has their own profile, plan and payment, so two children means two payments.',
        'A price change applies from your next payment, never to a month you have already paid.',
      ] },
      { h: 'Refunds', p: 'If you paid for a month and nothing has been reviewed yet and no call has been held in that month, you can ask for a full refund by writing to {email}. Once a recording has been reviewed or a call has been held, that month is not refunded. A refund goes back by the same method. Any fee charged by the transfer service itself may be deducted.' },
      { h: 'Reviews and calls', list: [
        'Your teacher listens to the recordings you send and replies with a green check, or with a note and a request to try again. We usually reply quickly, but we cannot promise an exact time.',
        'With the Gold plan you get a 30-minute call each week, booked from a free time on the site. You can cancel a booked call on the site up to 12 hours before it starts. After that, please write to your teacher.',
        'A green check is your teacher\'s review of that recording. It is not a formal certificate or ijaza.',
      ] },
      { h: 'Your recordings', p: 'Your recordings belong to you. By sending one, you allow your teacher to listen to it, keep it and review it. Recordings are private and are never published or shown to other students. You can ask us to delete them at any time.' },
      { h: 'Respectful use', p: 'Please be respectful with your teacher and others. Do not share your account, do not try to break or misuse the site, and do not copy or share other people\'s recordings or messages. We may suspend an account that does.' },
      { h: 'Quran text and audio', p: 'The Quran text and recitations come from the sources listed on the Credits page. We take great care, but no site is free of mistakes. If you notice one, please tell us so we can fix it.' },
      { h: 'The service', p: 'We do our best to keep Huffaz running and your data safe, but the site may sometimes be unavailable, and it is provided as it is. We may improve or change features over time.' },
      { h: 'Ending your account', p: 'You can stop at any time, and you can delete your account from your profile page or by writing to {email}. We may close an account that breaks these terms.' },
      { h: 'Questions', p: 'For anything about these terms, write to {email}. We may update this page, and the date at the top shows the latest version.' },
    ],
  },
  ar: {
    title: 'شروط الاستخدام',
    updated: 'آخر تحديث: ديسمبر 2026',
    sections: [
      { h: 'استخدام حُفَّاظ', p: 'يساعدك حُفَّاظ على حفظ القرآن ومراجعته: تقرأ وتستمع وتسجّل نفسك، ويراجع معلّم تسجيلاتك. نرجو أن تكتب معلومات صحيحة عند التسجيل، وأن تحافظ على سرّية كلمة المرور، وأن يكون لكل شخص حساب واحد.' },
      { h: 'السن', p: 'إن كان عمر الطالب أقل من 18 عامًا فيجب أن ينشئ الحساب أحد والديه أو وليّ أمره، أو يوافق عليه، وبذلك يوافق على هذه الشروط نيابةً عن الطفل.' },
      { h: 'الباقات والدفع', list: [
        'توجد باقتان شهريتان: الفضية والذهبية. وتظهر الأسعار في صفحة الباقات.',
        'تدفع بإحدى الطرق المذكورة في صفحة الدفع، ويُفتح حسابك عند تأكيد الدفع.',
        'لا يتجدد شيء تلقائيًا. وإن لم تدفع للشهر التالي توقف اشتراكك مؤقتًا، وتبقى تسجيلاتك وتقدّمك محفوظة، ويعود كل شيء عندما تدفع من جديد.',
        'يمكن لعدة أطفال استخدام حساب واحد. ولكل طفل ملفه وباقته ودفعته، فطفلان يعنيان دفعتين.',
        'أي تغيير في الأسعار يسري من دفعتك التالية، ولا يمسّ شهرًا دفعت ثمنه.',
      ] },
      { h: 'استرداد المبلغ', p: 'إذا دفعت عن شهر ولم تتم مراجعة أي تسجيل فيه ولم تُعقد أي مكالمة، فيمكنك طلب استرداد المبلغ كاملًا بمراسلتنا على {email}. وبعد مراجعة تسجيل أو عقد مكالمة لا يُسترد ثمن ذلك الشهر. ويُرد المبلغ بالطريقة نفسها التي دفعت بها، وقد تُخصم منه الرسوم التي تأخذها جهة التحويل نفسها.' },
      { h: 'المراجعة والمكالمات', list: [
        'يستمع معلمك إلى التسجيلات التي ترسلها ويرد عليك بعلامة خضراء، أو بملاحظة وطلب إعادة المحاولة. وعادةً نرد بسرعة، لكن لا نستطيع الوعد بوقت محدد.',
        'مع الباقة الذهبية تحصل على مكالمة مدتها 30 دقيقة كل أسبوع، تحجزها من وقت متاح في الموقع. ويمكنك إلغاء مكالمة محجوزة من الموقع قبل موعدها بـ 12 ساعة على الأقل، وبعد ذلك راسل معلمك.',
        'العلامة الخضراء هي مراجعة معلمك لذلك التسجيل، وليست شهادة رسمية ولا إجازة.',
      ] },
      { h: 'تسجيلاتك', p: 'تسجيلاتك ملكك. وبإرسالك التسجيل تأذن لمعلمك بالاستماع إليه وحفظه ومراجعته. التسجيلات خاصة، ولا تُنشر ولا تُعرض على طلاب آخرين. ويمكنك أن تطلب حذفها في أي وقت.' },
      { h: 'الاستخدام باحترام', p: 'نرجو أن تحترم معلمك والآخرين. لا تشارك حسابك مع غيرك، ولا تحاول تعطيل الموقع أو إساءة استخدامه، ولا تنسخ تسجيلات الآخرين أو رسائلهم أو تنشرها. وقد نوقف الحساب الذي يخالف ذلك.' },
      { h: 'نص القرآن والصوت', p: 'نص القرآن والتلاوات مأخوذة من المصادر المذكورة في صفحة المصادر والشكر. نحرص على الدقة، لكن لا يخلو موقع من الأخطاء. فإن لاحظت خطأً فأخبرنا لنصححه.' },
      { h: 'الخدمة', p: 'نبذل جهدنا ليبقى حُفَّاظ يعمل وتبقى بياناتك محفوظة، لكن قد يتعذر الدخول إلى الموقع أحيانًا، وهو يُقدَّم كما هو. وقد نحسّن المزايا أو نغيّرها مع الوقت.' },
      { h: 'إنهاء حسابك', p: 'يمكنك التوقف في أي وقت، ويمكنك حذف حسابك من صفحة ملفك الشخصي أو بمراسلتنا على {email}. وقد نغلق الحساب الذي يخالف هذه الشروط.' },
      { h: 'أسئلة', p: 'لأي استفسار عن هذه الشروط راسلنا على {email}. وقد نحدّث هذه الصفحة، والتاريخ في أعلاها يوضح آخر نسخة.' },
    ],
  },
};

/* ---- forgot / reset password ---- */
function viewForgot() {
  $('#app').innerHTML = `
    <div class="card authbox">
      <h2>${t('forgotTitle')}</h2>
      <p class="muted">${t('forgotHelp')}</p>
      <form id="forgotform">
        <label for="em">${t('email')}</label><input id="em" type="email" required autocomplete="email">
        <div id="fmsg"></div>
        <p><button class="primary" style="width:100%" id="fbtn">${t('sendLink')}</button></p>
      </form>
      <p class="center"><a href="/login">${t('backToLogin')}</a></p>
    </div>`;
  $('#forgotform').onsubmit = async (e) => {
    e.preventDefault();
    const btn = $('#fbtn'), msg = $('#fmsg');
    btn.disabled = true;
    const { error } = await db.auth.resetPasswordForEmail($('#em').value.trim(), {
      redirectTo: location.origin + '/reset',
    });
    btn.disabled = false;
    if (error) {
      if (/seconds|rate limit|too many/i.test(error.message || '')) { cooldown(btn, msg, waitSecs(error.message)); return; }
      msg.innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return;
    }
    msg.innerHTML = `<div class="msg ok">${t('resetSent')}</div>`;
  };
}

function viewReset() {
  if (!session) {
    $('#app').innerHTML = `<div class="card authbox"><div class="msg err">${t('resetInvalid')}</div>
      <p class="center"><a href="/forgot">${t('forgot')}</a></p></div>`;
    return;
  }
  $('#app').innerHTML = `
    <div class="card authbox">
      <h2>${t('resetTitle')}</h2>
      <form id="resetform">
        <label for="np">${t('newPassword')}</label>
        ${pwInput('np', 'new-password')}
        <label for="np2">${t('passConfirm')}</label>
        ${pwInput('np2', 'new-password')}
        <div id="rmsg"></div>
        <p><button class="primary" style="width:100%" id="rbtn">${t('savePassword')}</button></p>
      </form>
    </div>`;
  wirePwToggles();
  $('#resetform').onsubmit = async (e) => {
    e.preventDefault();
    const pw = $('#np').value, btn = $('#rbtn'), msg = $('#rmsg');
    if (pw.length < 8) { msg.innerHTML = `<div class="msg err">${t('passMin')}</div>`; return; }
    if (pw !== $('#np2').value) { msg.innerHTML = `<div class="msg err">${t('passMismatch')}</div>`; return; }
    btn.disabled = true;
    const { error } = await db.auth.updateUser({ password: pw });
    btn.disabled = false;
    if (error) { msg.innerHTML = `<div class="msg err">${esc(error.message)}</div>`; return; }
    const to = isTeacher() ? '/review' : (hasAccess() ? '/' : '/pay');
    $('#app').innerHTML = `<div class="card confirmbox">
      <div class="okmark"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" stroke-width="3"/><path d="M15 27l8 8 15-17" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <h1>${t('pwDoneTitle')}</h1>
      <p class="muted">${t('pwDoneText')}</p>
      <p><a class="btn primary" href="${to}">${t('confHome')}</a></p>
    </div>`;
  };
}

/* ---- student: my recordings ---- */
async function signedUrl(path) {
  const { data } = await db.storage.from('recordings').createSignedUrl(path, 3600);
  return data ? data.signedUrl : '';
}

const rwBadge = (r) => (r.riwaya === 'warsh' ? `<span class="badge rw">${t('riwayaWarsh')}</span> ` : '');

function statusBadge(st) {
  const label = st === 'approved' ? t('approved') : st === 'retry' ? t('retry') : t('pending');
  return `<span class="badge ${st}">${label}</span>`;
}

async function viewMine() {
  const app = $('#app');
  if (!session) { location.assign('/login'); return; }
  const { data, error } = await db.from('recordings').select('*')
    .eq('student_id', session.user.id).order('created_at', { ascending: false });
  if (error) throw error;
  let since = '';
  try { since = localStorage.getItem(seenKey()) || ''; localStorage.setItem(seenKey(), new Date().toISOString()); } catch (e) { /* ignore */ }
  const isNew = (r) => r.status !== 'pending' && !!since && !!r.reviewed_at && r.reviewed_at > since;
  data.sort((x, y) => (isNew(y) ? 1 : 0) - (isNew(x) ? 1 : 0));   // just-reviewed recordings first, the rest stay newest first
  if (myNew) { myNew = 0; _shownNew = 0; renderHeader(); }
  if (!data.length) { app.innerHTML = `<div class="card center muted">${t('noRecordings')}</div>`; return; }
  app.innerHTML = data.map((r) => `
    <details class="card rec recfold${isNew(r) ? ' isnew' : ''}">
      <summary><h3>${isNew(r) ? `<em class="newtag">${t('newTag')}</em>` : ''}${esc(surahName(r.surah_number))} \u00b7 ${t('ayahRange')} ${r.from_ayah}\u2013${r.to_ayah}</h3>
        <div class="recmeta">${rwBadge(r)}${statusBadge(r.status)}<span class="muted small">${fmtDateTime(r.created_at)}</span></div><i class="gchev" aria-hidden="true"></i></summary>
      <div class="recbody">
      <audio controls preload="none" data-path="${esc(r.audio_path)}"></audio>
      ${r.teacher_note ? `<div class="note"><b>${t('teacherNote')}:</b> ${esc(r.teacher_note)}</div>` : ''}
      ${(r.marks || []).length ? `<div class="markbox" data-rid="${r.id}"></div>` : ''}
      ${r.status !== 'approved' ? `<button class="danger" data-del="${r.id}" data-path="${esc(r.audio_path)}">${t('deleteRec')}</button>` : ''}
      </div>
    </details>`).join('');
  data.forEach((r) => { recMem[r.id] = r; });
  $$('audio[data-path]').forEach(async (a) => { a.src = await signedUrl(a.dataset.path); });
  $$('.markbox[data-rid]').forEach((el) => fillMarkBox(el, recMem[el.dataset.rid]));
  $$('[data-del]').forEach((b) => {
    b.onclick = async () => {
      if (!confirm(t('confirmDelete'))) return;
      b.disabled = true;
      const { error: e1 } = await db.from('recordings').delete().eq('id', b.dataset.del).eq('student_id', session.user.id);
      if (e1) { console.error(e1); b.disabled = false; alert(t('errGeneric')); return; }
      const notes = ((recMem[b.dataset.del] || {}).marks || []).map((m) => m.p).filter(Boolean);
      await db.storage.from('recordings').remove([b.dataset.path, ...notes]);
      viewMine();
    };
  });
}

/* ---- surahs the student already knows: the list, and the one check call that is included in every plan ---- */
async function loadClaims(id, rw) {   // [{ surah_number, created_at }], or null before add-call-checks.sql is run
  try {
    const { data, error } = await db.from('memorized_claims').select('surah_number,riwaya,created_at').eq('student_id', id).eq('riwaya', rw);
    return error ? null : data || [];
  } catch (e) { return null; }
}
/* claimed, and not heard on a call since */
const waitingClaims = (claims, checks) => (claims || []).filter((c) => !(checks || []).some((k) => k.surah_number === c.surah_number && new Date(k.created_at) > new Date(c.created_at)))
  .map((c) => c.surah_number).sort((a, b) => (a === 1 ? -1 : b === 1 ? 1 : b - a));
async function loadPlacement(id) {
  try { const { data, error } = await db.from('placement_calls').select('*').eq('student_id', id).maybeSingle(); return error ? null : data; } catch (e) { return null; }
}
const placementOn = (p) => !!(p && !p.done && p.starts_at && new Date(p.starts_at).getTime() > Date.now() - 3600000);

// small tiles that turn green one after the other, like the map after the call
const knArt = () => `<div class="knart" aria-hidden="true">${[114, 113, 112, 111, 110, 109].map((n, i) => `<i style="--i:${i}"><b>${n}</b>${ICONS.check}</i>`).join('')}</div>`;
async function knownCard() {   // home page and My path
  if (!session || isTeacher() || !hasAccess()) return '';
  const [claims, p] = await Promise.all([loadClaims(session.user.id, riwaya), loadPlacement(session.user.id)]);
  if (claims === null) return '';
  const card = (title, text, btns) => `<section class="knowncard">${knArt()}<div class="kntext"><h2>${esc(title)}</h2><p>${esc(text)}</p><div class="row">${btns}</div></div></section>`;
  if (claims.length) {
    if (!waitingClaims(claims, myChecks).length) return '';
    if (placementOn(p)) return card(t('knYours'), fmtCall(p.starts_at), `<a class="btn gold" href="/known">${t('khSee')}</a>`);
    if (p) return '';
    return card(t('knBookHead'), t('khBook'), `<a class="btn gold knshine" href="/known">${t('khBookBtn')}</a>`);
  }
  if (myChecks.length || Object.keys(covered).length > 3 || store.get('fresh_' + session.user.id)) return '';
  return card(t('khTitle'), t('khText'), `<a class="btn gold knshine" href="/known">${t('khBtn')}</a><button class="knno" id="khno">${t('khNo')}</button>`);
}
function wireKnownCard() {
  if ($('#khno')) $('#khno').onclick = () => { store.set('fresh_' + session.user.id, '1'); const c = $('.knowncard'); c.classList.add('bye'); setTimeout(() => c.remove(), 320); };
}

async function viewKnown() {
  const app = $('#app'), id = session.user.id;
  const claims = await loadClaims(id, riwaya);
  if (claims === null) { app.innerHTML = `<div class="card center muted">${t('knBookOff')}</div>`; return; }
  const wait = new Set(waitingClaims(claims, myChecks));
  const picked = new Set(wait);
  const green = (n) => covered[n] && covered[n].size >= ayahCount(n);
  const groups = [];   // Al-Fatiha, then hizb 60 back to hizb 1; every surah is listed once, in the hizb where it begins
  orderedSurahs().slice(1).forEach((s) => {
    const h = hizbOf(s.number, 1), g = groups[groups.length - 1];
    if (g && g.h === h) g.l.push(s.number); else groups.push({ h, l: [s.number] });
  });
  const box = (n) => `<label class="knbox${green(n) ? ' green' : ''}"><input type="checkbox" data-kn="${n}" ${green(n) ? 'checked disabled' : picked.has(n) ? 'checked' : ''}><i class="kntick" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><span><b>${esc(surahTitle(surahs[n - 1]))}</b><small>${green(n) ? t('knGreen') : ayN(ayahCount(n))}</small></span></label>`;
  const SHOW = 4;
  app.innerHTML = `<a class="backlink" href="/goals">${t('navGoals')}</a>
    <section class="knowncard knhero">${knArt()}<div class="kntext"><h1>${t('knTitle')}</h1><p>${t('knIntro')}</p>
      <ol class="knsteps" id="knsteps">${[1, 2, 3].map((k) => `<li><i>${k}</i><span>${t('knS' + k)}</span></li>`).join('')}</ol></div></section>
    <div id="knbook"></div>
    <section class="knpick"><h2>${t('knPick')}</h2><p class="muted small">${t('knPart')}</p>
      <div class="kngrid">${box(1)}</div>
      ${groups.map((g, i) => `<details class="kngroup card" style="--i:${Math.min(i, 5)}" ${i < 3 || g.l.some((n) => picked.has(n)) ? 'open' : i >= SHOW ? 'hidden' : ''}><summary><i class="gchev" aria-hidden="true"></i><b>${esc(t('hizbN').replace('{n}', g.h))}</b><small class="muted" data-knn="${g.l.join(',')}"></small>
        <button type="button" class="chipbtn" data-knall="${g.l.join(',')}">${t('knAll')}</button></summary><div class="kngrid">${g.l.map(box).join('')}</div></details>`).join('')}
      <p class="center"><button class="chipbtn" id="knmore">${t('knMore')}</button></p>
      <div class="knsave" id="knbar"><b id="kncount" aria-live="polite"></b><button class="primary" id="knsave">${t('knSave')}</button><div id="knmsg" role="alert"></div></div></section>`;
  $('#knmore').onclick = () => { const l = $$('.kngroup[hidden]'); l.slice(0, 8).forEach((x) => { x.hidden = false; }); if (l.length <= 8) $('#knmore').parentNode.remove(); };
  const steps = (k) => $$('#knsteps li').forEach((x, i) => { x.className = i + 1 < k ? 'past' : i + 1 === k ? 'now' : ''; });
  const open = (l) => l.filter((n) => !green(n));
  let saving = false, barTimer = null;
  const changed = () => picked.size !== wait.size || [...picked].some((n) => !wait.has(n));
  const bar = () => {   // slides in when there is something to save, and away again after "Saved"
    clearTimeout(barTimer);
    const b = $('#knsave');
    b.classList.remove('okay'); b.disabled = saving; b.textContent = t(saving ? 'knSaving' : 'knSave');
    $('#knbar').classList.toggle('gone', !saving && !changed());
  };
  const paint = () => {
    bar();
    $('#kncount').textContent = t('knCount').replace('{n}', picked.size);
    $$('[data-kn]').forEach((c) => { if (!c.disabled) c.checked = picked.has(+c.dataset.kn); });
    $$('[data-knn]').forEach((x) => { const l = x.dataset.knn.split(',').map(Number); x.textContent = t('knOf').replace('{a}', l.filter((n) => green(n) || picked.has(n)).length).replace('{b}', l.length); });
    $$('[data-knall]').forEach((b) => { const l = open(b.dataset.knall.split(',').map(Number)); b.hidden = !l.length; b.textContent = t(l.every((n) => picked.has(n)) ? 'knNone' : 'knAll'); });
  };
  $$('[data-kn]').forEach((c) => { c.onchange = () => { const n = +c.dataset.kn; if (c.checked) picked.add(n); else picked.delete(n); $('#knmsg').innerHTML = ''; paint(); }; });
  $$('[data-knall]').forEach((b) => { b.onclick = (e) => {
    e.preventDefault();
    const l = open(b.dataset.knall.split(',').map(Number)), all = l.every((n) => picked.has(n));
    l.forEach((n) => (all ? picked.delete(n) : picked.add(n)));
    $('#knmsg').innerHTML = ''; paint();
  }; });
  $('#knsave').onclick = async () => {
    if (saving || !changed()) return;
    saving = true; $('#knmsg').innerHTML = ''; bar();
    const want = [...picked], add = want.filter((n) => !wait.has(n)), gone = [...wait].filter((n) => !picked.has(n));
    let err = null;
    try {
      ({ error: err } = await db.from('memorized_claims').delete().eq('student_id', id).eq('riwaya', riwaya).in('surah_number', add.concat(gone)));
      if (!err && add.length) ({ error: err } = await db.from('memorized_claims').insert(add.map((n) => ({ student_id: id, surah_number: n, riwaya }))));
    } catch (e) { err = e; }
    saving = false;
    const btn = $('#knsave'); if (!btn) return;   // the page was changed meanwhile
    if (err) { console.error(err); bar(); $('#knmsg').innerHTML = `<div class="msg err">${t('knErr')}</div>`; return; }
    wait.clear(); want.forEach((n) => wait.add(n));
    book().then(() => { if (add.length && $('#knbook') && !changed()) setTimeout(() => { if ($('#knbook') && !changed()) $('#knbook').scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 1100); });
    if (changed()) { bar(); return; }   // something was ticked while saving
    btn.disabled = true; btn.classList.add('okay'); btn.innerHTML = `${ICONS.check}<span>${t('knSavedB')}</span>`;
    barTimer = setTimeout(() => { if ($('#knbar')) $('#knbar').classList.add('gone'); }, 1600);
  };
  const book = async () => {
    const el = $('#knbook'), loc = lang === 'ar' ? 'ar-u-nu-latn' : 'en-GB';
    const wa = waLink(t('callsMsg')), waBtn = wa ? `<a class="btn small ghost wabtn" href="${wa}" target="_blank" rel="noopener">${t('callsBook')}</a>` : '';
    const p = await loadPlacement(id);
    if (!el || !el.isConnected) return;   // the page was changed meanwhile
    steps(placementOn(p) || p ? 3 : wait.size ? 2 : 1);
    if (placementOn(p)) {
      const late = new Date(p.starts_at).getTime() - Date.now() < 12 * 3600000;
      el.innerHTML = `<section class="card knbookc"><h3>${t('knYours')}</h3><p class="nctime">${esc(fmtCall(p.starts_at))}</p><p class="muted small">${t('bkZoomNote')}</p>
        <div class="row"><button class="primary" id="knjoin">${t('bkJoin')}</button>${late ? '' : `<button class="danger" id="kncancel">${t('bkCancel')}</button>`}</div>${late ? `<p class="muted small">${t('knLate')}</p>` : ''}<div id="knbmsg"></div></section>`;
      $('#knjoin').onclick = async () => {
        const { data } = await db.rpc('placement_call_link');
        if (data && /^https:\/\//i.test(data)) window.open(data, '_blank', 'noopener'); else $('#knbmsg').innerHTML = `<div class="msg err">${t('bkNoLink')}</div>`;
      };
      if ($('#kncancel')) $('#kncancel').onclick = async () => {
        if (!confirm(t('bkCancelConfirm'))) return;
        const { data, error } = await db.rpc('cancel_placement_call');
        if (error || !data) { $('#knbmsg').innerHTML = `<div class="msg err">${t('knLate')}</div>`; return; }
        book();
      };
      return;
    }
    if (p) { el.innerHTML = `<section class="card knbookc"><p>${t('knDone')}${wait.size ? ` ${esc(t('knStill').replace('{n}', wait.size))}` : ''}</p>${wait.size ? waBtn : ''}</section>`; return; }
    if (!wait.size) { el.innerHTML = ''; return; }
    const { data: slots, error } = await db.rpc('placement_slots');
    if (!el.isConnected) return;
    if (error) { el.innerHTML = `<section class="card knbookc"><h3>${t('knBookHead')}</h3><p class="muted">${t('knBookOff')}</p>${waBtn}</section>`; return; }
    const days = {};
    (slots || []).forEach((x) => { const k = new Date(x.starts_at).toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long' }); (days[k] = days[k] || []).push(x); });
    el.innerHTML = `<section class="card knbookc"><h3>${t('knBookHead')}</h3><p class="muted small">${t('knBookHelp')}</p>
      ${Object.keys(days).map((d) => `<div class="ctday"><b>${esc(d)}</b><div class="ctslots">${days[d].map((x) => `<button class="slotbtn" data-pbook="${esc(x.id)}" data-at="${esc(x.starts_at)}">${new Date(x.starts_at).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' })}</button>`).join('')}</div></div>`).join('') || `<p class="muted">${t('bkNone')}</p>${waBtn}`}<div id="knbmsg"></div></section>`;
    $$('[data-pbook]').forEach((b) => { b.onclick = async () => {
      if (!confirm(t('bkConfirm').replace('{t}', fmtCall(b.dataset.at)))) return;
      $$('[data-pbook]').forEach((x) => (x.disabled = true));
      const r = await db.rpc('book_placement_call', { p_slot: b.dataset.pbook });
      if (r.error || !r.data) { $('#knbmsg').innerHTML = `<div class="msg err">${t('knSlotGone')}</div>`; setTimeout(book, 1800); return; }
      book();
    }; });
  };
  paint();
  book().catch((e) => console.error(e));   // the list can be used while the call times are loading
}

/* ---- teacher: the call session. The student's map in front of you: tap a surah, mark mistakes, give the result ---- */
let csRw = null;
async function viewSession(id) {
  const app = $('#app');
  const all = async (make) => { const r = await fetchAll(make); if (r.error) throw r.error; return r.data; };
  const pr = await db.from('profiles').select('id,full_name').eq('id', id).maybeSingle();
  if (pr.error || !pr.data) { viewNotFound(); return; }
  const test = await db.from('call_checks').select('id').limit(1);
  if (test.error) { app.innerHTML = `<div class="card center">${t('csMissing')}</div>`; return; }
  const [recsAll, claimsH, claimsW, rv, place] = await Promise.all([
    all(() => db.from('recordings').select('*').eq('student_id', id).eq('status', 'approved').order('id')),
    loadClaims(id, 'hafs'), loadClaims(id, 'warsh'),
    db.from('surah_revisions').select('*').eq('student_id', id), loadPlacement(id)]);
  if (!csRw) {   // the recitation this student uses
    const last = [...recsAll].sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0];
    csRw = (claimsW || []).length > (claimsH || []).length || (!(claimsH || []).length && last && last.riwaya === 'warsh') ? 'warsh' : 'hafs';
  }
  const rw = csRw;
  if (rw === 'warsh') await ensureWarsh();
  const total = (n) => (rw === 'warsh' ? warshData.counts[n] : surahs[n - 1].numberOfAyahs);
  const recs = recsAll.filter((r) => (r.riwaya === 'warsh' ? 'warsh' : 'hafs') === rw), claims = rw === 'warsh' ? claimsW : claimsH;
  let checks = [], M = null, wait = [], cur = null, busy = false;
  const load = async () => {
    checks = sortChecks(await all(() => db.from('call_checks').select('*').eq('student_id', id).eq('riwaya', rw).order('id')));
    M = buildMemo(recs, rv.data || [], checks);
    wait = waitingClaims(claims, checks);
  };
  await load();
  app.innerHTML = `<a class="backlink" href="/students" id="csback">${t('csBack')}</a>
    <div class="cshead"><div class="grow"><h1 class="ptitle">${esc(pr.data.full_name || '\u2014')}</h1><p class="muted">${t('csTitle')}</p></div>
      <div class="chips" role="group" aria-label="${esc(t('riwayaTitle'))}"><button class="chip ${rw === 'hafs' ? 'active' : ''}" data-csrw="hafs">${t('riwayaHafs')}</button><button class="chip ${rw === 'warsh' ? 'active' : ''}" data-csrw="warsh">${t('riwayaWarsh')}</button></div></div>
    <section class="card" id="csmap"></section><div id="cspanel"></div>`;
  $('#csback').onclick = (e) => { e.preventDefault(); history.pushState(null, '', '/students'); reviewTab = 'students'; reviewStudent = id; stuTab = 'ov'; stuSel = 0; markNav(); viewReview(); };
  $$('[data-csrw]').forEach((b) => { b.onclick = () => { if (b.dataset.csrw !== rw) { csRw = b.dataset.csrw; viewSession(id); } }; });

  const drawMap = (msg) => {
    const tile = (n, cls, extra) => `<button class="tile ${cls}${cur === n ? ' sel' : ''}" data-cs="${n}"><span class="tnum">${n}</span><span class="tname"><bdi>${esc(surahTitle(surahs[n - 1]))}</bdi></span>${extra || ''}</button>`;
    const have = orderedSurahs().map((s) => s.number).filter((n) => !wait.includes(n) && (M.covered[n] || M.fixes[n]));
    const badge = (n) => (M.fixes[n] ? `<em class="fixn">${fixAyahs(n, M.fixes).length}</em>` : '');
    $('#csmap').innerHTML = `<h3>${t('csMap')}</h3>${msg ? `<div class="msg ok" role="status">${esc(msg)}</div>` : ''}
      <div class="legend"><span><i class="dot claim"></i>${t('csWait')}</span><span><i class="dot fresh"></i>${t('legFresh')}</span><span><i class="dot aging"></i>${t('legAging')}</span><span><i class="dot due"></i>${t('legDue')}</span><span><em class="fixn still">1</em>${t('legFix')}</span></div>
      ${wait.length || have.length ? `<div class="tiles">${wait.map((n) => tile(n, 'claim')).join('')}${have.map((n) => {
        const pct = Math.round((M.covered[n] ? M.covered[n].size : 0) / total(n) * 100);
        return tile(n, rawFreshness(n, M).state, `${badge(n)}<span class="tbar"><i style="width:${pct}%"></i></span>`);
      }).join('')}</div>` : `<p class="muted">${t('csEmpty')}</p>`}
      ${claims && claims.length && !wait.length ? `<p class="muted">${t('csAllHeard')}</p>` : ''}
      <div class="row csmore"><select id="csother" aria-label="${esc(t('csOther'))}"><option value="">${t('csOther')}</option>${orderedSurahs().map((s) => `<option value="${s.number}">${s.number}. ${esc(surahTitle(s))}</option>`).join('')}</select>
        ${place && !placementOn(place) ? `<button class="chipbtn" id="csagain">${t('csMore')}</button>` : ''}</div>`;
    $$('[data-cs]').forEach((b) => { b.onclick = () => openSurah(+b.dataset.cs); });
    $('#csother').onchange = (e) => { if (e.target.value) openSurah(+e.target.value); };
    if ($('#csagain')) $('#csagain').onclick = async () => {
      $('#csagain').disabled = true;
      const { error } = await db.from('placement_calls').delete().eq('student_id', id);
      if (error) { console.error(error); alert(t('errGeneric')); $('#csagain').disabled = false; return; }
      $('#csagain').outerHTML = `<span class="muted small">${t('csMoreOk')}</span>`;
    };
  };

  const openSurah = async (n, quiet) => {
    if (busy) return;
    cur = n;
    $$('[data-cs]').forEach((b) => b.classList.toggle('sel', +b.dataset.cs === n));
    const panel = $('#cspanel'), max = total(n), key = `calldraft_${id}_${rw}_${n}`;
    const txt = await loadAyahs(n, rw);
    if (cur !== n || !document.body.contains(panel)) return;
    const got = M.covered[n] && !wait.includes(n) ? [...M.covered[n], ...fixAyahs(n, M.fixes)] : [];
    let from = got.length ? Math.min(...got) : 1, to = got.length ? Math.max(...got) : max;
    let bad = new Set();   // "ayah:word"
    try { const d = JSON.parse(localStorage.getItem(key) || 'null'); if (d) { bad = new Set(d.w); from = d.f; to = d.t; } } catch (e) { /* ignore */ }
    const keep = () => { try { if (bad.size) localStorage.setItem(key, JSON.stringify({ w: [...bad], f: from, t: to })); else localStorage.removeItem(key); } catch (e) { /* ignore */ } };
    const words = (a) => wordList(txt.ar[a - 1]).length;
    const inRange = () => [...bad].map((x) => x.split(':').map(Number)).filter(([a]) => a >= from && a <= to).sort((x, y) => x[0] - y[0] || x[1] - y[1]);
    const last = checks.filter((c) => c.surah_number === n).pop();
    const old = fixMarks(n, M.fixes);
    const resName = { good: 'csGood', mistakes: 'csFix', no: 'csNo' };
    panel.innerHTML = `<section class="card cspanel"><div class="row"><h2 class="grow">${n}. ${esc(surahTitle(surahs[n - 1]))}</h2>
        <span class="csrange"><small class="muted">${t('csAyahs')}</small> <input type="number" id="csf" min="1" max="${max}" value="${from}" aria-label="${esc(t('fromAyah'))}">\u2013<input type="number" id="cst" min="1" max="${max}" value="${to}" aria-label="${esc(t('toAyah'))}"></span></div>
      ${last ? `<p class="muted small">${esc(t('csLast').replace('{r}', t(resName[last.result])).replace('{d}', fmtDate(last.created_at)))} <button class="linkbtn" id="csundo">${t('csUndo')}</button></p>` : ''}
      <p class="muted small">${t('csHint')}${old.length ? ` ${t('csPrev')}` : ''}</p>
      <div class="quran-snip marktext cstext ${rw === 'warsh' ? 'warsh' : ''}" id="cstext"></div>
      <div class="csbar"><span class="csn" id="csn" aria-live="polite"></span>
        <button class="primary" data-res="good"><b>${t('csGood')}</b><small>${t('csGoodS')}</small></button>
        <button class="warn" data-res="mistakes"><b>${t('csFix')}</b><small>${t('csFixS')}</small></button>
        <button class="csno" data-res="no"><b>${t('csNo')}</b><small>${t('csNoS')}</small></button></div><div id="csmsg"></div></section>`;
    const paint = () => {
      $$('#cstext .mw').forEach((w) => w.classList.toggle('hit', bad.has(w.dataset.a + ':' + w.dataset.i)));
      const k = new Set(inRange().map((x) => x[0])).size;
      $('#csn').textContent = k ? t('csMarks').replace('{n}', k) : '';
      $('[data-res="good"]').disabled = !!k; $('[data-res="mistakes"]').disabled = !k;
    };
    const text = () => {
      $('#cstext').innerHTML = markedAyahs(txt.ar, from, to, []);
      old.forEach((m) => { for (let i = m.f; i <= m.t; i++) { const w = $(`#cstext .mw[data-a="${m.a}"][data-i="${i}"]`); if (w) w.classList.add('was'); } });
      paint();
    };
    text();
    $('#cstext').onclick = (e) => {
      const w = e.target.closest('.mw'), end = e.target.closest('.aend');
      if (busy || (!w && !end)) return;
      if (w) { const k = w.dataset.a + ':' + w.dataset.i; if (bad.has(k)) bad.delete(k); else bad.add(k); }
      else {
        const a = +end.dataset.e, ks = Array.from({ length: words(a) }, (_, i) => a + ':' + i), full = ks.every((k) => bad.has(k));
        ks.forEach((k) => (full ? bad.delete(k) : bad.add(k)));
      }
      keep(); paint();
    };
    const valid = () => { const a = parseInt($('#csf').value, 10), b = parseInt($('#cst').value, 10); return a >= 1 && b >= a && b <= max ? [a, b] : null; };
    $('#csf').onchange = $('#cst').onchange = () => { const r = valid(); $('#csmsg').innerHTML = r ? '' : `<div class="msg err">${t('csRange')}</div>`; if (r) { [from, to] = r; keep(); text(); } };
    if ($('#csundo')) $('#csundo').onclick = async () => {
      if (!confirm(t('csUndoQ').replace('{s}', surahName(n)))) return;
      const { error } = await db.from('call_checks').delete().eq('id', last.id);
      if (error) { console.error(error); alert(t('errGeneric')); return; }
      await load(); drawMap(); openSurah(n, true);
    };
    $$('[data-res]').forEach((b) => { b.onclick = async () => {
      if (busy) return;
      const r = valid(); if (!r) { $('#csmsg').innerHTML = `<div class="msg err">${t('csRange')}</div>`; return; }
      [from, to] = r;
      const marks = [];   // neighbouring words become one mark
      inRange().forEach(([a, i]) => { const p = marks[marks.length - 1]; if (p && p.a === a && p.t === i - 1) p.t = i; else marks.push({ a, f: i, t: i, p: null }); });
      if ((b.dataset.res === 'good') === !!marks.length && b.dataset.res !== 'no') return;
      busy = true;
      const lock = $$('.cspanel button,.cspanel input'); lock.forEach((x) => (x.disabled = true));
      let err = null;
      try {
        ({ error: err } = await authRetry(() => db.from('call_checks').insert({ student_id: id, surah_number: n, riwaya: rw, from_ayah: from, to_ayah: to, result: b.dataset.res, marks,
          is_first: !(M.covered[n] && M.covered[n].size), teacher_id: session.user.id })));
        if (!err) { try { localStorage.removeItem(key); } catch (e) { /* ignore */ } await load(); }
      } catch (e) { err = err || e; }
      busy = false;
      if (err) { console.error(err); lock.forEach((x) => (x.disabled = false)); paint(); $('#csmsg').innerHTML = `<div class="msg err">${t('knErr')}</div>`; return; }
      cur = null; panel.innerHTML = '';
      drawMap(t('csSaved').replace('{s}', surahName(n)));
      if (wait.length) openSurah(wait[0]); else $('#csmap').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }; });
    if (!quiet) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  drawMap();
}

/* ---- teacher: review queue + students dashboard ---- */
let reviewTab = 'pending';
let stuTab = 'ov', stuFilter = 'all', stuQuery = '', stuSel = 0;   // the students page: open tab, filter chip, search text
let reviewStudent = null;   // student id when looking at one student

/* if this recording is part of a goal step, the full range of that step (so one click can mark all of it) */
function wholeStepRange(r) {
  const n = r.surah_number;
  const warsh = r.riwaya === 'warsh';
  if (warsh && !(typeof warshData !== 'undefined' && warshData && warshData.counts[n])) return null;
  const count = (warsh && warshData.counts[n]) || (surahs[n - 1] && surahs[n - 1].numberOfAyahs);
  if (!count) return null;
  let from = r.from_ayah, to = r.to_ayah, hit = false;
  CONFIG.GOALS.forEach((g) => g.steps.forEach((it) => {
    if (it[0] !== n) return;
    const a = it[1] || 1, b = Math.min(it[2] || count, count);
    if (a > count || a > r.to_ayah || b < r.from_ayah) return;
    hit = true; from = Math.min(from, a); to = Math.max(to, b);
  }));
  return hit && (from !== r.from_ayah || to !== r.to_ayah) ? { from, to } : null;
}

/* ---- word marks: the teacher taps words and records a voice note; the student taps a marked word to listen ---- */
const recMem = {};   // recordings on screen, by id
const wordList = (txt) => String(txt || '').split(/\s+/).filter(Boolean);
function markedAyahs(ar, f, to, marks, o = {}) {
  const hit = (a, i) => marks.findIndex((m) => m.a === a && i >= m.f && i <= m.t);
  const list = o.only
    ? [...new Set(marks.map((m) => m.a))].sort((x, y) => x - y)
    : Array.from({ length: to - f + 1 }, (_, k) => f + k);
  const one = (a) => {
    const w = wordList(ar[a - 1]).map((x, i) => {
      const k = hit(a, i), m = k >= 0 ? marks[k] : null;
      const sel = o.sel && o.sel.a === a && i >= o.sel.f && i <= o.sel.t;
      return `<span class="mw${m ? ' hit' : ''}${m && (m.p || m.blob) ? ' vo' : ''}${sel ? ' sel' : ''}" data-a="${a}" data-i="${i}"${m ? ` data-m="${k}"` : ''}${m && m.p ? ` data-p="${esc(m.p)}"` : ''}>${esc(x)}${m && (m.p || m.blob) && i === m.t ? '<svg class="spk" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>' : ''}</span>`;
    }).join(' ');
    return `${w} <span class="aend" data-e="${a}">\ufd3f${a}\ufd3e</span>`;
  };
  return o.only
    ? list.map((a) => `<p class="mline"><small class="muted">${t('mkAyah').replace('{a}', a)}</small>${one(a)}</p>`).join('')
    : list.map(one).join(' ');
}
const markedWords = (txt, marks) => wordList(txt).map((w, i) => (marks.some((m) => i >= m.f && i <= m.t) ? `<span class="mw hit">${esc(w)}</span>` : esc(w))).join(' ');
let notePlayer = null;
async function fillMarkBox(el, r) {
  const marks = r.marks || [];
  if (!marks.length) return;
  const txt = await loadAyahs(r.surah_number, r.riwaya === 'warsh' ? 'warsh' : 'hafs');
  const urls = {};
  await Promise.all(marks.filter((m) => m.p).map(async (m) => { urls[m.p] = await signedUrl(m.p); }));   // ready before the tap, so phones allow the sound
  el.innerHTML = `<h4>${t('mkTitle')}</h4><p class="muted small">${t(marks.some((m) => m.p) ? 'mkHint2' : 'mkHint3')}</p><p class="mkerr" hidden>${t('mkErr')}</p>
    <div class="quran-snip mtext ${r.riwaya === 'warsh' ? 'warsh' : ''}">${markedAyahs(txt.ar, r.from_ayah, r.to_ayah, marks, { only: true })}</div>`;
  el.onclick = async (e) => {
    const w = e.target.closest('.mw.vo');
    if (!w) return;
    const bad = () => { $('.mkerr', el).hidden = false; };
    if (!urls[w.dataset.p]) { urls[w.dataset.p] = await signedUrl(w.dataset.p); if (!urls[w.dataset.p]) { bad(); return; } }
    $('.mkerr', el).hidden = true;
    if (notePlayer) notePlayer.pause();
    $$('.mw.playing').forEach((x) => x.classList.remove('playing'));
    const k = w.dataset.m;
    const mine = $$(`.mw[data-m="${k}"]`, el);
    mine.forEach((x) => x.classList.add('playing'));
    notePlayer = new Audio(urls[w.dataset.p]);
    notePlayer.onended = () => mine.forEach((x) => x.classList.remove('playing'));
    notePlayer.onerror = () => { mine.forEach((x) => x.classList.remove('playing')); bad(); };
    notePlayer.play().catch(() => { mine.forEach((x) => x.classList.remove('playing')); bad(); });
  };
}

/* teacher: mark words in a recording that waits for review */
function setupMarker(card, el, ar, f, to) {
  const marks = [];
  let sel = null, rec = null, mr = null, stream = null, chunks = [];
  const box = document.createElement('div');
  box.className = 'marker';
  el.after(box);
  const phrase = (m) => wordList(ar[m.a - 1]).slice(m.f, m.t + 1).join(' ');
  const addMark = () => {
    if (!sel) return;
    marks.push({ ...sel, blob: rec && rec.blob, url: rec && rec.url });
    sel = null; rec = null;
  };
  card._flush = () => { if (mr && mr.state === 'recording') return; addMark(); };
  card._marks = marks;
  const paint = () => {
    const recording = mr && mr.state === 'recording';
    el.innerHTML = markedAyahs(ar, f, to, marks, { sel });
    box.innerHTML = `
      ${sel ? `<div class="mpanel"><div class="mselt">${t('mkAyah').replace('{a}', sel.a)} \u00b7 <span class="quranw">${esc(phrase(sel))}</span></div>
        <div class="row">
          <button type="button" class="${recording ? 'danger' : ''}" data-mrec>${recording ? t('mkStop') : rec ? t('mkAgain') : t('mkRec')}</button>
          <button type="button" class="primary" data-madd ${recording ? 'disabled' : ''}>${t('mkAdd')}</button>
          <button type="button" data-mcancel>${t('mkCancel')}</button></div>
        ${rec ? `<audio controls src="${rec.url}"></audio>` : ''}</div>` : `<p class="muted small mkhint">${t('mkHint')}</p>`}
      ${marks.length ? `<div class="mlist"><b>${t('mkList').replace('{n}', marks.length)}</b>
        ${marks.map((m, k) => `<div class="mitem"><span class="grow"><small class="muted">${t('mkAyah').replace('{a}', m.a)}</small> <span class="quranw">${esc(phrase(m))}</span></span>
          ${m.url ? `<audio controls src="${m.url}"></audio>` : `<small class="muted">${t('mkNoVoice')}</small>`}
          <button type="button" class="xbtn" data-mdel="${k}" aria-label="${esc(t('removeGoal'))}">\u00d7</button></div>`).join('')}</div>` : ''}`;
    const q = (s2) => $(s2, box);
    if (q('[data-mrec]')) q('[data-mrec]').onclick = async () => {
      if (mr && mr.state === 'recording') { mr.stop(); return; }
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { alert(t('micDenied')); return; }
      mr = newRecorder(stream);
      chunks = [];
      mr.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      mr.onstop = () => {
        stream.getTracks().forEach((x) => x.stop());
        rec = recBlob(mr, chunks);
        paint();
      };
      mr.start();
      paint();
    };
    if (q('[data-madd]')) q('[data-madd]').onclick = () => { addMark(); paint(); };
    if (q('[data-mcancel]')) q('[data-mcancel]').onclick = () => { if (mr && mr.state === 'recording') { mr.onstop = () => stream.getTracks().forEach((x) => x.stop()); mr.stop(); } rec = null; sel = null; paint(); };
    $$('[data-mdel]', box).forEach((b) => { b.onclick = () => { marks.splice(+b.dataset.mdel, 1); paint(); }; });
  };
  el.onclick = (e) => {
    const w = e.target.closest('.mw');
    if (!w || (mr && mr.state === 'recording')) return;
    const a = +w.dataset.a, i = +w.dataset.i;
    if (!sel || sel.a !== a || sel.f !== sel.t) sel = { a, f: i, t: i };
    else if (i === sel.f) sel = null;
    else sel = { a, f: Math.min(sel.f, i), t: Math.max(sel.f, i) };
    paint();
  };
  paint();
}

function recCard(r, showStudent) {
  const whole = r.status === 'pending' ? wholeStepRange(r) : null;
  recMem[r.id] = r;
  return `
    <div class="card rec" data-id="${r.id}" data-stu="${r.student_id}">
      <div class="row"><h3 class="grow">${esc(surahName(r.surah_number))} · ${t('ayahRange')} ${r.from_ayah}–${r.to_ayah}</h3>
        ${rwBadge(r)}${r.is_revision ? `<span class="badge rev">${t('revBadge')}</span> ` : ''}${statusBadge(r.status)}</div>
      <div class="muted small">${showStudent ? `${t('student')}: <b>${esc((r.student && r.student.full_name) || '—')}</b> ${testTag(r.student_id)} · ` : ''}${fmtDateTime(r.created_at)}</div>
      <div class="quran-snip ${r.riwaya === 'warsh' ? 'warsh' : ''}${r.status === 'pending' ? ' marktext' : ''}" ${r.status === 'pending' ? 'data-pend="1" ' : ''}data-snip="${r.surah_number}:${r.from_ayah}:${r.to_ayah}:${r.riwaya === 'warsh' ? 'warsh' : 'hafs'}">…</div>
      <audio controls preload="none" data-path="${esc(r.audio_path)}"></audio>
      ${r.status === 'pending' ? `
        <textarea rows="2" placeholder="${esc(t('note'))}"></textarea>
        <div class="row" style="margin-top:.6rem">
          <button class="primary" data-act="approved">${t('approve')}</button>
          ${whole ? `<button class="primary" data-act="approved" data-from="${whole.from}" data-to="${whole.to}" title="${esc(t('approveWholeHelp'))}">${t('approveWhole')} (${whole.from}\u2013${whole.to})</button>` : ''}
          <button class="warn" data-act="retry">${t('tryAgain')}</button>
        </div>` : `${r.teacher_note ? `<div class="note"><b>${t('teacherNote')}:</b> ${esc(r.teacher_note)}</div>` : ''}${(r.marks || []).length ? `<div class="markbox" data-rid="${r.id}"></div>` : ''}`}
    </div>`;
}

function wireRecCards() {
  $$('audio[data-path]').forEach(async (a) => { a.src = await signedUrl(a.dataset.path); });
  $$('[data-snip]').forEach(async (el) => {
    const parts = el.dataset.snip.split(':');
    const [s, f, to] = parts.slice(0, 3).map(Number);
    const txt = await loadAyahs(s, parts[3]);
    if (el.dataset.pend) { setupMarker(el.closest('.card'), el, txt.ar, f, to); return; }
    el.textContent = txt.ar.slice(f - 1, to).map((a, i) => `${a} ﴿${f + i}﴾`).join(' ');
  });
  $$('.markbox[data-rid]').forEach((el) => fillMarkBox(el, recMem[el.dataset.rid]));
  $$('[data-act]').forEach((b) => {
    b.onclick = async () => {
      const card = b.closest('.card');
      const note = $('textarea', card).value.trim();
      if (card._flush) card._flush();
      $$('button', card).forEach((x) => (x.disabled = true));
      const out = [];
      try {
        const mk = card._marks || [];
        for (let k = 0; k < mk.length; k++) {
          let p = null;
          if (mk[k].blob) {
            const ext = (mk[k].blob.type || '').includes('mp4') ? 'm4a' : 'webm';
            p = `${card.dataset.stu}/note-${card.dataset.id}-${k}-${Date.now()}.${ext}`;
            const up = await db.storage.from('recordings').upload(p, mk[k].blob, { contentType: mk[k].blob.type || 'audio/webm' });
            if (up.error) throw up.error;
          }
          out.push({ a: mk[k].a, f: mk[k].f, t: mk[k].t, p });
        }
      } catch (e) { console.error(e); $$('button', card).forEach((x) => (x.disabled = false)); alert(t('errGeneric')); return; }
      const { error: err } = await db.from('recordings').update({
        status: b.dataset.act, teacher_note: note || null,
        ...(out.length ? { marks: out } : {}),
        teacher_id: session.user.id, reviewed_at: new Date().toISOString(),
        ...(b.dataset.from ? { from_ayah: +b.dataset.from, to_ayah: +b.dataset.to } : {}),
      }).eq('id', card.dataset.id);
      if (err) { console.error(err); $$('button', card).forEach((x) => (x.disabled = false)); alert(t('errGeneric')); return; }
      card.dataset.out = b.dataset.act;
      card.classList.add('leaving');
      setTimeout(viewReview, 420);
    };
  });
}

/* ---- teacher: surahs students asked for, waiting for the ayah range ---- */
async function loadGoalReqs() {
  try {
    const { data, error } = await db.from('my_goals').select('id,student_id,surah_number').eq('needs_range', true).order('created_at');
    if (error || !data || !data.length) return [];
    const ids = [...new Set(data.map((x) => x.student_id))];
    const pr = await db.from('profiles').select('id,full_name').in('id', ids);
    const nm = {};
    ((pr && pr.data) || []).forEach((p) => { nm[p.id] = p.full_name; });
    return data.map((x) => ({ id: x.id, n: x.surah_number, name: nm[x.student_id] || '\u2014' }));
  } catch (e) { return []; }
}
function goalReqsHtml(reqs) {
  if (!reqs.length) return '';
  return `<section class="card goalreqs"><h3>${t('goalReqTitle')} <em class="nbadge">${reqs.length}</em></h3>
    ${reqs.map((r) => { const c = ayahCount(r.n); return `
    <form class="greq" data-id="${r.id}" data-n="${r.n}">
      <div class="grow"><b>${esc(r.name)}</b>
        <div class="muted small">${esc(surahName(r.n))} \u00b7 ${t('ayahsInSurah').replace('{n}', c)} \u00b7 <a href="/surah/${r.n}" target="_blank" rel="noopener">${t('openSurah')}</a></div></div>
      <input type="number" data-f min="1" max="${c}" value="1" aria-label="${esc(t('fromAyah'))}" placeholder="${esc(t('fromAyah'))}">
      <input type="number" data-t min="1" max="${c}" value="${c}" aria-label="${esc(t('toAyah'))}" placeholder="${esc(t('toAyah'))}">
      <button class="primary" type="submit">${t('goalReqSet')}</button>
    </form>`; }).join('')}</section>`;
}
function wireGoalReqs() {
  $$('.greq').forEach((f) => {
    f.onsubmit = async (e) => {
      e.preventDefault();
      const c = ayahCount(+f.dataset.n);
      const a = parseInt($('[data-f]', f).value, 10), b = parseInt($('[data-t]', f).value, 10);
      if (!(a >= 1 && b >= a && b <= c)) { alert(t('goalReqInvalid')); return; }
      $$('button,input', f).forEach((x) => (x.disabled = true));
      const whole = a === 1 && b === c;
      const { error } = await db.from('my_goals').update({ from_ayah: whole ? null : a, to_ayah: whole ? null : b, needs_range: false }).eq('id', f.dataset.id);
      if (error) { console.error(error); $$('button,input', f).forEach((x) => (x.disabled = false)); alert(t('errGeneric')); return; }
      await loadTodo();
      viewReview();
    };
  });
}

const localInput = (iso) => { const d = new Date(iso), p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; };
/* the logo of a payment method. wu from a student's notice can be either of the two companies, so it shows both */
const PAYWAY = { bank: 'pyBankS', paypal: 'PayPal', wu: 'Western Union', moneygram: 'MoneyGram', remitly: 'Remitly', cash: 'pyCash', free: 'pyFree', wumg: 'pyWuMg' };
const payWayName = (k) => { const w = PAYWAY[k] || PAYWAY.bank; return w.startsWith('py') ? t(w) : w; };
function payLogo(k) {
  const wu = [].concat(CONFIG.LOGOS.wu || []), L = { bank: [CONFIG.LOGOS.bank], paypal: [CONFIG.LOGOS.paypal], remitly: [CONFIG.LOGOS.remitly], wu: [wu[0]], moneygram: [wu[1]], wumg: wu }[k];
  const art = { cash: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/>', free: '<path d="M4 11h16v9H4zM3 7.5h18V11H3zM12 7.5V20"/><path d="M12 7.5C9 7.5 7.5 6.300 7.500 4.900 7.500 3.700 8.400 3 9.400 3 11 3 12 5 12 7.500zM12 7.500c3 0 4.500-1.200 4.500-2.600 0-1.200-.9-1.900-1.900-1.900C13 3 12 5 12 7.500z"/>' }[k];
  if (art) return `<span class="pylogo ${k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${art}</svg></span>`;
  return (L || []).filter(Boolean).map((u) => `<span class="pylogo${/-dark\./.test(u) ? ' dark' : ''}"><img src="${esc(u)}" alt=""></span>`).join('');
}
/* test accounts: the teacher's own and friends' accounts, kept apart from real students. A child follows the parent */
let testIds = new Set(), testRows = null;   // everyone who counts as a test, and only those marked by hand (null before add-test-accounts.sql)
async function loadTests(profiles) {
  let r; try { r = await db.from('test_accounts').select('student_id'); } catch (e) { r = { error: e }; }
  testRows = r.error ? null : new Set((r.data || []).map((x) => x.student_id));
  testIds = new Set(testRows || []);
  if (!testIds.size) return;
  let kids = profiles;
  if (!kids) { const k = await db.from('profiles').select('id,parent_id').eq('role', 'student'); kids = k.data || []; }
  kids.forEach((p) => { if (p.parent_id && testRows.has(p.parent_id)) testIds.add(p.id); });
}
const testTag = (id) => (testIds.has(id) ? `<span class="tstag">${t('tsTag')}</span>` : '');
const money = (n) => '$' + Number(n || 0).toLocaleString('en', { maximumFractionDigits: 2 });
let payOpen = null, payFilter = 'all', payQuery = '';   // payments page: the open student, the filter and the search text
async function viewReview() {
  const app = $('#app');
  if (!session) { location.assign('/login'); return; }
  if (!isTeacher()) { app.innerHTML = `<div class="msg err">${t('notTeacher')}</div>`; return; }

  const tabs = reviewTab === 'pending' || reviewTab === 'done' ? `
    <div class="tabs">
      <button class="${reviewTab === 'pending' ? 'active' : ''}" data-tab="pending">${t('pendingTab')}${todo.rec + todo.goal ? `<em class="nbadge">${todo.rec + todo.goal}</em>` : ''}</button>
      <button class="${reviewTab === 'done' ? 'active' : ''}" data-tab="done">${t('doneTab')}</button>
    </div>` : `<h1>${t(reviewTab === 'payments' ? 'tabPay' : 'studentsTab')}</h1>`;
  const wireTabs = () => $$('[data-tab]').forEach((b) => {
    b.onclick = () => { reviewTab = b.dataset.tab; reviewStudent = null; const to = { students: '/students', payments: '/payments' }[reviewTab] || '/review'; if (path() !== to) history.replaceState(null, '', to); markNav(); viewReview(); };
  });

  /* ---- payments ---- */
  if (reviewTab === 'payments') {
    let [pr, rq, sb, cl, mp] = await Promise.all([
      db.from('profiles').select('id,full_name,email,parent_id,phone').eq('role', 'student').order('full_name'),
      db.from('payment_requests').select('*').order('created_at', { ascending: false }).limit(500),
      db.from('subscriptions').select('*'),
      fetchAll(() => db.from('call_log').select('student_id,delta').order('id')),
      db.from('manual_payments').select('*').order('created_at', { ascending: false }).limit(1000),   // optional until add-payments.sql is run
    ]);
    if (pr.error) pr = await db.from('profiles').select('id,full_name,email').eq('role', 'student').order('full_name');   // before the family update
    const calls = {}; ((cl && cl.data) || []).forEach((x) => { calls[x.student_id] = (calls[x.student_id] || 0) + x.delta; });
    if (pr.error || rq.error || sb.error) throw (pr.error || rq.error || sb.error);
    const names = {}; (pr.data || []).forEach((p) => { names[p.id] = p; });
    const subs = {}; (sb.data || []).forEach((x) => { subs[x.student_id] = x; });
    const today = new Date().toISOString().slice(0, 10);
    const pend = (rq.data || []).filter((r) => r.status === 'pending');
    const famNote = (p) => (p && p.parent_id && names[p.parent_id] ? ` <span class="muted small">\u00b7 ${esc(t('famOf').replace('{name}', names[p.parent_id].full_name || '\u2014'))}</span>` : '');
    const nm = (id) => esc((names[id] && names[id].full_name) || '\u2014') + famNote(names[id]);
    await loadTests(pr.data || []);
    const canLog = !mp.error;
    const paid = {};   // student -> payments, newest first
    (rq.data || []).filter((r) => r.status === 'confirmed').map((r) => ({ sid: r.student_id, plan: r.plan, way: r.method === 'wu' ? 'wumg' : PAYWAY[r.method] ? r.method : 'bank', at: r.created_at, usd: ((CONFIG.PLANS[r.plan] || {}).usd || 0) * (isYearly(r) ? CONFIG.YEARLY_MONTHS : 1), proof: r.proof_path }))
      .concat((mp.data || []).map((r) => ({ sid: r.student_id, plan: r.plan, way: r.method, at: r.created_at, usd: +r.amount })))
      .sort((a, b) => new Date(b.at) - new Date(a.at)).forEach((x) => { (paid[x.sid] = paid[x.sid] || []).push(x); });
    const nowD = new Date(), inMonth = Object.values(paid).flat().filter((x) => { if (testIds.has(x.sid)) return false; const d = new Date(x.at); return x.usd > 0 && d.getMonth() === nowD.getMonth() && d.getFullYear() === nowD.getFullYear(); });
    const waTo = (o) => {   // a ready WhatsApp message; a child is reached on the parent's number
      const ph = o.p.phone || (names[o.p.parent_id] || {}).phone;
      if (!ph) return '';
      const msg = t(!o.x ? 'pyMsgNew' : o.on ? 'pyMsgSoon' : 'pyMsgEnd').replace('{name}', plain(o.p.id)).replace('{d}', o.x ? fmtDate(o.x.paid_until) : '');
      return `https://wa.me/${waNum(ph)}?text=${encodeURIComponent(msg)}`;
    };
    const plain = (id) => (names[id] && names[id].full_name) || '\u2014';
    // state of each student: end (days left, today = 0), on (active), need (no plan, ended, or 5 days or less left)
    const info = (p) => {
      const x = subs[p.id], left = x ? Math.round((new Date(x.paid_until + 'T12:00:00Z') - new Date(today + 'T12:00:00Z')) / DAY) : null;
      const on = left !== null && left >= 0;
      return { p, x, on, left, test: testIds.has(p.id), need: !on || left <= 5, gold: on && x.plan === 'gold' };
    };
    // first those who need something (ending soon, ended, never had a plan), then the others by end date
    const rank = (o) => (o.on ? (o.need ? 0 : 3) : o.x ? 1 : 2);
    const list = Object.values(names).map(info).sort((a, b) => rank(a) - rank(b) || (a.on ? a.left - b.left : 0));
    const row = (o) => {
      const { p, x, on, left } = o, open = payOpen === p.id;
      const hist = paid[p.id] || [], wa = o.need ? waTo(o) : '';
      const badge = on ? `<span class="pmb ${x.plan}">${t(x.plan)}</span>` : `<span class="pmb off">${t(x ? 'payExpired' : 'payNoPlan')}</span>`;
      const when = on ? `${esc(t(left === 0 ? 'pmLast' : left === 1 ? 'pmLeft1' : 'pmLeft').replace('{n}', left))} \u00b7 ${t('payUntil')} ${fmtDate(x.paid_until)}` : x ? esc(t('pmEnded').replace('{d}', fmtDate(x.paid_until))) : t('pmNever');
      return `<div class="pmrow${open ? ' open' : ''}" data-row="${p.id}" data-need="${o.need ? 1 : 0}" data-on="${on ? 1 : 0}" data-test="${o.test ? 1 : 0}" data-name="${esc((plain(p.id) + ' ' + (p.email || '')).toLowerCase())}">
        <div class="pmtop"><button type="button" class="pmhead" data-open="${p.id}" aria-expanded="${open}"><span class="pmav">${esc((p.full_name || '?').trim().charAt(0).toUpperCase())}</span>
          <span class="pmwho"><span class="pmname"><b>${esc(p.full_name || '\u2014')}</b>${testTag(p.id)}${badge}${hist.length ? `<span class="pyway" title="${esc(payWayName(hist[0].way))}">${payLogo(hist[0].way)}<em>${esc(payWayName(hist[0].way))}</em></span>` : ''}</span><small class="${o.need && on ? 'soon' : ''}">${when}${famNote(p)}</small></span>
          <span class="pmgo">${t(open ? 'pmClose' : 'pmManage')}<i class="gchev" aria-hidden="true"></i></span></button>
        ${wa ? `<a class="pywa" href="${wa}" target="_blank" rel="noopener" title="${esc(t(o.x ? 'pyRemind' : 'pyHello'))}" aria-label="${esc(t(o.x ? 'pyRemind' : 'pyHello') + ': ' + plain(p.id))}"><img src="${esc(CONFIG.LOGOS.whatsapp)}" alt=""></a>` : ''}</div>
        <div class="pmbody" ${open ? '' : 'hidden'}>
          <div class="pmsec"><h4>${t('pmAddH')}</h4><div class="row"><button class="pmadd silver" data-add="${p.id}" data-plan="silver">+ ${t('silver')}</button><button class="pmadd gold" data-add="${p.id}" data-plan="gold">+ ${t('gold')}</button></div></div>
          ${o.gold ? `<div class="pmsec"><h4>${esc(t('pmCallsLeft').replace('{n}', Math.max(0, calls[p.id] || 0)))}</h4><div class="row"><button class="chipbtn" data-call="-1" data-sid="${p.id}">${t('callDone')}</button><button class="chipbtn" data-call="1" data-sid="${p.id}">${t('callPlus')}</button></div></div>
          <div class="pmsec"><h4>${t('pmNextH')}</h4><div class="row"><input type="datetime-local" aria-label="${esc(t('callsNext'))}" data-nc="${p.id}" value="${x.next_call ? localInput(x.next_call) : ''}"><button class="chipbtn" data-ncs="${p.id}">${t('callsSave')}</button></div></div>` : ''}
          ${testRows ? (() => { const par = !testRows.has(p.id) && o.test; return `<label class="tssw${par ? ' off' : ''}"><input type="checkbox" role="switch" data-test-sw="${p.id}" ${o.test ? 'checked' : ''} ${par ? 'disabled' : ''}><i aria-hidden="true"></i><span><b>${t('tsSw')}</b><small>${par ? esc(t('tsChild').replace('{n}', plain(p.parent_id))) : t('tsHelp')}</small></span></label>`; })() : ''}
          <div class="pmsec pyhist"><h4>${t('pyHist')}</h4>${hist.length ? hist.map((h) => `<div class="pyline"><span class="pylogos">${payLogo(h.way)}</span><span class="grow"><b>${esc(payWayName(h.way))}</b><small>${fmtDate(h.at)} \u00b7 ${t(h.plan)}</small></span>${h.proof ? `<button class="chipbtn" data-proof="${esc(h.proof)}">${t('proofView')}</button>` : ''}<b class="pyusd${h.usd ? '' : ' zero'}"><bdi>${h.usd ? money(h.usd) : t('pyFree')}</bdi></b></div>`).join('') : `<p class="muted small">${t('pyNoHist')}</p>`}</div>
        </div></div>`;
    };
    const real = list.filter((o) => !o.test), cnt = { all: real.length, need: real.filter((o) => o.need).length, on: real.filter((o) => o.on).length, test: list.length - real.length };
    if (payFilter === 'test' && !cnt.test) payFilter = 'all';
    app.innerHTML = `${tabs}
      <div class="pystats"><div class="main"><small>${t('pyMonth')}</small><b><bdi>${money(inMonth.reduce((m, x) => m + x.usd, 0))}</bdi></b><span>${esc(t(inMonth.length === 1 ? 'pyFrom1' : 'pyFrom').replace('{n}', inMonth.length))}</span></div>
        <div><small>${t('pyActive')}</small><b>${cnt.on}</b></div><div class="${cnt.need ? 'warnn' : ''}"><small>${t('pmNeed')}</small><b>${cnt.need}</b></div></div>
      ${pend.length ? `<section class="card pmreqs"><h3>${t('pmReqN')} <em class="nbadge">${pend.length}</em></h3>
        ${pend.map((r) => `<div class="pmreq"><span class="pylogos">${payLogo(r.method === 'wu' ? 'wumg' : PAYWAY[r.method] ? r.method : 'bank')}</span><div class="grow"><b>${nm(r.student_id)}</b> ${testTag(r.student_id)}
          <div class="muted small">${t(r.plan)} \u00b7 ${t(({ bank: 'mBank', paypal: 'mPaypal', wu: 'mWu', remitly: 'mRemitly' })[r.method] || 'mBank')} \u00b7 ${fmtDate(r.created_at)}${r.reference ? ` \u00b7 <bdi>${esc(r.reference)}</bdi>` : ''}</div></div>
          ${r.proof_path ? `<button class="chipbtn" data-proof="${esc(r.proof_path)}">${t('proofView')}</button>` : ''}
          <button class="primary small" data-ok="${r.id}" data-sid="${r.student_id}" data-plan="${r.plan}" data-days="${isYearly(r) ? 365 : 30}">${isYearly(r) ? t('payYear') : t('payConfirm')}</button>
          <button class="chipbtn pmrej" data-no="${r.id}" data-sid="${r.student_id}">${t('payReject')}</button></div>`).join('')}</section>` : `<p class="pmnone">${ICONS.check}<span>${t('pmNoReq')}</span></p>`}
      <section class="card pmlist"><div class="pmtools"><div class="chips">${[['all', 'pmAll'], ['need', 'pmNeed'], ['on', 'pmOn'], ...(cnt.test ? [['test', 'tsTab']] : [])].map(([k, w]) => `<button class="chip ${payFilter === k ? 'active' : ''}" data-pf="${k}">${t(w)} <span>${cnt[k]}</span></button>`).join('')}</div>
        ${list.length > 5 ? `<input type="search" id="pmq" placeholder="${esc(t('pmFind'))}" aria-label="${esc(t('pmFind'))}" value="${esc(payQuery)}">` : ''}</div>
        ${list.map(row).join('')}<p class="muted center" id="pmempty" hidden>${t('pmNone')}</p></section>`;
    const sift = () => {
      let any = false; const q = payQuery.trim().toLowerCase();
      $$('.pmrow').forEach((r) => { const ok = (payFilter === 'test' ? r.dataset.test === '1' : r.dataset.test === '0' && (payFilter === 'all' || r.dataset[payFilter] === '1')) && r.dataset.name.includes(q); r.hidden = !ok; any = any || ok; });
      $('#pmempty').hidden = any; $('#pmempty').textContent = t(!cnt.all && payFilter !== 'test' ? 'tsNone' : 'pmNone');
      $$('[data-pf]').forEach((b) => b.classList.toggle('active', b.dataset.pf === payFilter));
    };
    $$('[data-test-sw]').forEach((c) => { c.onchange = async () => {
      const id = c.dataset.testSw, on = c.checked; c.disabled = true;
      const { error } = on ? await db.from('test_accounts').insert({ student_id: id }) : await db.from('test_accounts').delete().eq('student_id', id);
      if (error) { console.error(error); c.checked = !on; c.disabled = false; alert(t('errGeneric')); return; }
      payOpen = null; viewReview();
    }; });
    $$('[data-pf]').forEach((b) => { b.onclick = () => { payFilter = b.dataset.pf; sift(); }; });
    if ($('#pmq')) $('#pmq').oninput = (e) => { payQuery = e.target.value; sift(); }; else payQuery = '';
    $$('[data-open]').forEach((b) => { b.onclick = () => {
      payOpen = payOpen === b.dataset.open ? null : b.dataset.open;
      $$('.pmrow').forEach((r) => { const o = r.dataset.row === payOpen; r.classList.toggle('open', o); $('.pmbody', r).hidden = !o; const h = $('.pmhead', r); h.setAttribute('aria-expanded', String(o)); $('.pmgo', h).firstChild.textContent = t(o ? 'pmClose' : 'pmManage'); });
    }; });
    sift();
    wireTabs();
    const done = async (fn, b) => { $$('button', app).forEach((x) => (x.disabled = true)); try { await fn(); } catch (e) { console.error(e); alert(t('errGeneric')); } viewReview(); };
    $$('[data-ok]').forEach((b) => { b.onclick = () => done(() => extendSub(b.dataset.sid, b.dataset.plan, b.dataset.ok, +b.dataset.days || 30), b); });
    $$('[data-proof]').forEach((b) => { b.onclick = async () => {
      const { data } = await db.storage.from('proofs').createSignedUrl(b.dataset.proof, 600);
      if (data && data.signedUrl) window.open(data.signedUrl, '_blank', 'noopener');
    }; });
    $$('[data-no]').forEach((b) => { b.onclick = () => confirm(t('pmRejAsk').replace('{name}', plain(b.dataset.sid))) && done(async () => { const { error } = await db.from('payment_requests').update({ status: 'rejected' }).eq('id', b.dataset.no); if (error) throw error; }, b); });
    $$('[data-call]').forEach((b) => { const n = Math.max(0, calls[b.dataset.sid] || 0); b.onclick = () => (+b.dataset.call > 0 || confirm(t('pmCallAsk').replace('{name}', plain(b.dataset.sid)).replace('{a}', n).replace('{b}', Math.max(0, n - 1)))) && done(async () => {
      const { error } = await db.from('call_log').insert({ student_id: b.dataset.sid, delta: +b.dataset.call, reason: +b.dataset.call < 0 ? 'call done' : 'gift' });
      if (error) throw error;
      if (+b.dataset.call < 0) await db.from('subscriptions').update({ next_call: null }).eq('student_id', b.dataset.sid);   // that call happened, so no next time is set
    }, b); });
    $$('[data-ncs]').forEach((b) => { b.onclick = () => done(async () => {
      const v = $(`[data-nc="${b.dataset.ncs}"]`).value;
      const { error } = await db.from('subscriptions').update({ next_call: v ? new Date(v).toISOString() : null }).eq('student_id', b.dataset.ncs);
      if (error) throw error;
    }, b); });
    $$('[data-add]').forEach((b) => { b.onclick = () => {   // say exactly what will happen: a wrong tap here gives a free month
      const id = b.dataset.add, plan = b.dataset.plan, o = list.find((z) => z.p.id === id), from = o.on ? new Date(o.x.paid_until).getTime() : new Date(today).getTime();
      const until = fmtDate(new Date(from + 30 * DAY).toISOString().slice(0, 10)), sw = o.on && o.x.plan !== plan ? t('pmSwitch').replace('{a}', t(o.x.plan)).replace('{b}', t(plan)) : '';
      if (!canLog) { if (confirm(t('pmAsk').replace('{p}', t(plan)).replace('{name}', plain(id)).replace('{d}', until) + (sw ? '\n\n' + sw : ''))) done(() => extendSub(id, plan, null), b); return; }
      const price = CONFIG.PLANS[plan].usd, dlg = document.createElement('dialog');
      dlg.className = 'pydlg';
      dlg.innerHTML = `<form method="dialog"><div class="pydh"><span class="pmav">${esc(plain(id).trim().charAt(0).toUpperCase())}</span><div><h3>${esc(t('pyTitle').replace('{p}', t(plan)))}</h3><p>${esc(plain(id))}</p></div></div>
        ${sw ? `<p class="pysw">${esc(sw)}</p>` : ''}
        <fieldset><legend>${t('pyHow')}</legend><div class="pygrid">${['paypal', 'bank', 'wu', 'moneygram', 'remitly', 'cash', 'free'].map((k) => `<label><input type="radio" name="pyw" value="${k}">${payLogo(k)}<span>${esc(payWayName(k))}</span></label>`).join('')}</div></fieldset>
        <div class="pyrow"><label for="pyamt">${t('pyAmount')}</label><span class="pyamt" dir="ltr">$<input id="pyamt" type="number" min="0" max="9999" step="0.01" value="${price}"></span></div>
        <div class="pyrow"><span>${t('pyNew')}</span><b>${until}</b></div>
        <div class="pybtns"><button type="button" class="chipbtn" data-x>${t('pyCancel')}</button><button type="button" class="primary" data-go disabled>${t('pySave')}</button></div></form>`;
      document.body.appendChild(dlg);
      const amt = $('#pyamt', dlg), go = $('[data-go]', dlg), way = () => (($('[name="pyw"]:checked', dlg) || {}).value);
      const check = () => { go.disabled = !way() || (way() !== 'free' && !(amt.value !== '' && +amt.value > 0 && +amt.value <= 9999)); };
      let typed = price;
      $$('[name="pyw"]', dlg).forEach((r) => { r.onchange = () => { const f = way() === 'free'; amt.disabled = f; amt.value = f ? 0 : typed; check(); }; });
      amt.oninput = () => { typed = amt.value; check(); };
      dlg.addEventListener('close', () => { dlg.remove(); b.focus(); });
      dlg.onclick = (e) => { if (e.target === dlg) dlg.close(); };
      $('form', dlg).onsubmit = (e) => { e.preventDefault(); if (!go.disabled) go.click(); };
      $('[data-x]', dlg).onclick = () => dlg.close();
      go.onclick = () => {
        const w = way(), usd = w === 'free' ? 0 : +amt.value;
        go.disabled = true; dlg.close();
        done(async () => {
          await extendSub(id, plan, null);
          const { error } = await db.from('manual_payments').insert({ student_id: id, plan, method: w, amount: usd });
          if (error) { console.error(error); alert(t('pyNoTable')); }
        }, b);
      };
      dlg.showModal();
    }; });
    return;
  }

  /* ---- students dashboard ---- */
  if (reviewTab === 'students') {
    const getStudents = async () => {
      let r = await db.from('profiles').select('id,full_name,email,phone,role,created_at,parent_id').eq('role', 'student').order('full_name');
      if (r.error) r = await db.from('profiles').select('id,full_name,email,phone,role,created_at').eq('role', 'student').order('full_name');   // before the family update
      if (r.error) r = await db.from('profiles').select('id,full_name,email,role,created_at').eq('role', 'student').order('full_name');
      if (r.error) r = await db.from('profiles').select('id,full_name,role,created_at').eq('role', 'student').order('full_name');
      return r;
    };
    const safe = async (p) => { try { const r = await p; return r.error ? { data: [] } : r; } catch (e) { return { data: [] }; } };
    const [pr, rc, sb, cl, nt, rvr, ckr] = await Promise.all([
      getStudents(),
      fetchAll(() => db.from('recordings').select('*').order('id')),
      safe(db.from('subscriptions').select('*')),
      safe(fetchAll(() => db.from('call_log').select('student_id,delta').order('id'))),
      safe(db.from('teacher_notes').select('student_id,note')),
      safe(fetchAll(() => db.from('surah_revisions').select('student_id,surah_number,status,updated_at,level').order('student_id').order('surah_number'))),
      safe(fetchAll(() => db.from('call_checks').select('*').order('id'))),
    ]);
    if (pr.error) throw pr.error;
    if (rc.error) throw rc.error;
    { /* families: a child shows the parent's email and phone, and the parent is tagged */
      const byId = {}; (pr.data || []).forEach((p) => { byId[p.id] = p; });
      (pr.data || []).forEach((p) => { const par = p.parent_id && byId[p.parent_id]; if (par) { p.famOf = par.full_name || '\u2014'; p.email = par.email; p.phone = par.phone; par.fam = true; } });
    }
    const famLine = (p) => (p.famOf ? `<div class="muted small">${esc(t('famOf').replace('{name}', p.famOf))}</div>` : '');
    const famTagHtml = (p) => (p.fam ? `<em class="plantag fam">${t('famTag')}</em>` : '');
    const subOf = {}, callsOf = {}, noteOf = {}, revOf = {};
    (rvr.data || []).forEach((x) => { (revOf[x.student_id] = revOf[x.student_id] || {})[x.surah_number] = { status: x.status, at: new Date(x.updated_at).getTime(), level: x.level || 0 }; });
    const checksOf = {};
    (ckr.data || []).forEach((c) => { (checksOf[c.student_id] = checksOf[c.student_id] || []).push(c); });
    Object.keys(checksOf).forEach((k) => addCheckLevels(revOf[k] = revOf[k] || {}, checksOf[k]));
    (sb.data || []).forEach((x) => { subOf[x.student_id] = x; });
    (cl.data || []).forEach((x) => { callsOf[x.student_id] = (callsOf[x.student_id] || 0) + (x.delta || 0); });
    (nt.data || []).forEach((x) => { noteOf[x.student_id] = x.note || ''; });
    const planOf = (id) => { const s = subOf[id]; return s && s.plan && s.paid_until && s.paid_until >= new Date().toISOString().slice(0, 10) ? s.plan : null; };
    const planTag = (id) => { const p = planOf(id); return p ? `<em class="plantag ${p}">${esc(t(p))}</em>` : ''; };
    const avatar = (p) => `<span class="avatar stav">${esc(((p.full_name || p.email || '?').trim().charAt(0) || '?').toUpperCase())}</span>`;
    const dayKey = (d) => { const x = new Date(d); return `${x.getFullYear()}-${x.getMonth()}-${x.getDate()}`; };

    await loadTests(pr.data || []);
    const stats = {};
    (pr.data || []).forEach((p) => { stats[p.id] = { p, ayahs: new Set(), pending: 0, last: null, appr: {}, days: new Set(), recent: [] }; });
    (rc.data || []).forEach((r) => {
      const st = stats[r.student_id]; if (!st) return;
      st.days.add(dayKey(r.created_at));
      st.recent.push(r);
      if (r.status === 'approved') {
        const ts = new Date(r.reviewed_at || r.created_at).getTime();
        for (let a = r.from_ayah; a <= r.to_ayah; a++) {
          const k = (r.riwaya === 'warsh' ? 1000000 : 0) + r.surah_number * 1000 + a;
          st.ayahs.add(k);
          if (!(st.appr[k] > ts)) st.appr[k] = ts;
        }
      }
      if (r.status === 'pending') st.pending++;
      if (!st.last || r.created_at > st.last) st.last = r.created_at;
    });
    (ckr.data || []).forEach((c) => {   // surahs heard on a call
      const st = stats[c.student_id]; if (!st || c.result === 'no') return;
      const bad = new Set((c.marks || []).map((m) => m.a)), ts = new Date(c.created_at).getTime();
      for (let a = c.from_ayah; a <= c.to_ayah; a++) if (!bad.has(a)) {
        const k = (c.riwaya === 'warsh' ? 1000000 : 0) + c.surah_number * 1000 + a;
        st.ayahs.add(k);
        if (!(st.appr[k] > ts)) st.appr[k] = ts;
      }
    });
    Object.values(stats).forEach((st) => {
      const oldest = {}, newest = {};   // per surah: the oldest and the newest "latest approval" of its ayahs
      Object.entries(st.appr).forEach(([k, ts]) => {
        const sn = Math.floor((k % 1000000) / 1000);
        if (!(oldest[sn] < ts)) oldest[sn] = ts;
        if (!(newest[sn] > ts)) newest[sn] = ts;
      });
      st.again = {};
      const rvs = revOf[st.p.id] || {};
      st.revN = {};
      const seenRev = {};
      st.recent.forEach((r) => { if (r.is_revision && r.status === 'approved') { const k = `${r.surah_number}|${new Date(r.reviewed_at || r.created_at).toDateString()}`; if (!seenRev[k]) { seenRev[k] = 1; st.revN[r.surah_number] = (st.revN[r.surah_number] || 0) + 1; } } });
      Object.keys(oldest).forEach((sn) => {   // what the teacher decided after a call counts too
        const rv = rvs[sn];
        if (!rv) return;
        if (rv.status === 'ok') oldest[sn] = Math.max(oldest[sn], rv.at);
        else if (rv.at > newest[sn]) { oldest[sn] = 0; st.again[sn] = true; }
      });
      st.sn = oldest;
      st.stage = {};
      Object.keys(oldest).forEach((sn) => { st.stage[sn] = stageOf(st.revN[sn], rvs[sn] && rvs[sn].level); });
      st.due = Object.keys(oldest).filter((sn) => (Date.now() - oldest[sn]) / DAY >= CONFIG.STAGES[st.stage[sn]][1]).length;
      st.recent.sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
      let streak = 0, d = new Date();
      if (!st.days.has(dayKey(d))) d = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1);
      while (st.days.has(dayKey(d))) { streak++; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1); }
      st.streak = streak;
      st.idle = !st.last || (Date.now() - new Date(st.last).getTime()) / DAY >= 7;
    });

    /* one student */
    if (reviewStudent && stats[reviewStudent]) {
      const st = stats[reviewStudent], id = st.p.id, s = subOf[id], left = callsOf[id] || 0, plan = planOf(id);
      const numbers = [
        [st.ayahs.size.toLocaleString('en'), t('stApproved'), ''],
        [Object.keys(st.sn).length, t('stuSurahs'), ''],
        [st.streak, t('stuStreak'), ''],
        [st.pending, t('stPending'), st.pending ? 'hot' : ''],
        [st.due, t('stDue'), st.due ? 'hot' : ''],
      ].map((x) => `<div class="stunum ${x[2]}"><b>${x[0]}</b><span>${esc(x[1])}</span></div>`).join('');
      const head = `<div class="card sthead">
          <div class="stwho">${avatar(st.p)}<div class="grow">
            <h2>${esc(st.p.full_name || '\u2014')}${planTag(id)}${famTagHtml(st.p)}</h2>${famLine(st.p)}
            ${st.p.email ? `<div class="muted small"><bdi>${esc(st.p.email)}</bdi></div>` : ''}
            ${st.p.phone ? `<div class="muted small"><bdi dir="ltr">${esc(st.p.phone)}</bdi></div>` : ''}
            <div class="muted small">${st.p.created_at ? `${t('stuJoined')} ${fmtDate(st.p.created_at)}` : ''}${st.p.created_at && st.last ? ' \u00b7 ' : ''}${st.last ? ` \u00b7 ${t('stLast')}: ${fmtDate(st.last)}` : ''}</div>
          </div></div>
          <div class="stbtns"><a class="btn small primary" href="/session/${id}">${t('csBtn')}</a>${st.p.phone ? `<a class="btn small wabtn" href="https://wa.me/${waNum(st.p.phone)}" target="_blank" rel="noopener">${waLabel()}</a>` : ''}${st.p.email ? `<a class="btn small ghost" href="mailto:${esc(st.p.email)}">${t('stuEmail')}</a>` : ''}</div>
          <div class="stnums">${numbers}</div></div>`;
      const stTabs = [['ov', t('stuTabOv')], ['rec', t('stuTabRec')], ['plan', t('stuTabPlan')]].map((x) => `<button class="${stuTab === x[0] ? 'active' : ''}" data-stt="${x[0]}">${esc(x[1])}</button>`).join('');
      let body = '';
      if (stuTab === 'ov') {
        const tiles = Object.entries(st.sn).sort((a, b) => b[0] - a[0]).map(([n, ts]) => {
          const days = Math.floor((Date.now() - ts) / DAY), stg = CONFIG.STAGES[st.stage[n]], state = days >= stg[1] ? 'due' : days >= stg[0] ? 'aging' : 'fresh';
          const sr = surahs[n - 1];
          return `<button class="tile ${state}${stuSel === +n ? ' sel' : ''}" data-rvs="${n}" title="${esc(String(days))}">
            <span class="tnum">${n}</span>
            <span class="tname"><bdi>${esc(sr ? (lang === 'ar' ? sr.name.replace('\u0633\u064F\u0648\u0631\u064E\u0629\u064F ', '').replace('\u0633\u0648\u0631\u0629 ', '') : sr.englishName) : n)}</bdi></span>
            <span class="tbar"><i style="width:100%"></i></span></button>`;
        }).join('');
        const selSr = stuSel && st.sn[stuSel] !== undefined ? surahs[stuSel - 1] : null;
        const rvBar = selSr ? `<div class="rvbar"><b>${esc(surahName(stuSel))}</b>${st.again[stuSel] ? ` <span class="muted small">${t('rvAgain')}</span>` : ''}
            <div class="row" style="margin-top:.5rem"><button class="primary" data-rv="ok">${t('rvOk')}</button><button class="ghost" data-rv="again">${t('rvAgain')}</button><span id="rvmsg" class="muted small"></span></div></div>` : `<p class="muted small">${t('rvPick')}</p>`;
        const recent = st.recent.slice(0, 5).map((r) => `<div class="stevt"><span class="grow">${esc(surahName(r.surah_number))} \u00b7 ${r.from_ayah}\u2013${r.to_ayah}</span>${statusBadge(r.status)}<small class="muted">${fmtDate(r.created_at)}</small></div>`).join('');
        body = `<div class="card"><h3>${t('stuMapTitle')}</h3>
            <div class="legend"><span><i class="dot fresh"></i>${t('legFresh')}</span><span><i class="dot aging"></i>${t('legAging')}</span><span><i class="dot due"></i>${t('legDue')}</span></div>
            ${tiles ? `<div class="tiles">${tiles}</div>${rvBar}` : `<p class="muted">${t('stuMapEmpty')}</p>`}</div>
          <div class="card"><h3>${t('stuRecent')}</h3>${recent || `<p class="muted">${t('stNone')}</p>`}</div>`;
      } else if (stuTab === 'plan') {
        body = `<div class="card"><h3>${t('stuTabPlan')}</h3>
            ${plan ? `<div class="stline"><b>${esc(t(plan))}</b><span class="muted">${esc(t('payActive').replace('{d}', fmtDate(s.paid_until)))}</span></div>` : `<p class="muted">${t('stuPlanNone')}</p>`}
            ${plan === 'gold' ? `<div class="stline"><span>${t('stuCalls')}</span><b>${left}</b></div>${s.next_call ? `<div class="stline"><span>${t('stuNextCall')}</span><b>${esc(fmtCall(s.next_call))}</b></div>` : ''}` : ''}</div>
          <div class="card"><h3>${t('stuNotes')}</h3><p class="muted small">${t('stuNotesHelp')}</p>
            <textarea id="stnote" rows="4">${esc(noteOf[id] || '')}</textarea>
            <div class="row" style="margin-top:.5rem"><button class="primary" id="stnotesave">${t('stuNotesSave')}</button><span id="stnotemsg" class="muted small"></span></div></div>`;
      } else {
        const { data, error } = await db.from('recordings').select('*, student:profiles!student_id(full_name)')
          .eq('student_id', id).order('created_at', { ascending: false });
        if (error) throw error;
        body = data.length ? data.map((r) => recCard(r, false)).join('') : `<div class="card center muted">${t('stNone')}</div>`;
      }
      app.innerHTML = `${tabs}
        <a href="#" class="backlink" id="backstu">${t('allStudents')}</a>
        ${head}
        <div class="tabs stsub">${stTabs}</div>
        ${body}`;
      wireTabs();
      $('#backstu').onclick = (e) => { e.preventDefault(); reviewStudent = null; viewReview(); };
      $$('[data-stt]').forEach((b) => { b.onclick = () => { stuTab = b.dataset.stt; viewReview(); }; });
      if (stuTab === 'rec') wireRecCards();
      $$('[data-rvs]').forEach((b) => { b.onclick = () => { stuSel = +b.dataset.rvs; viewReview(); }; });
      $$('[data-rv]').forEach((b) => { b.onclick = async () => {
        b.disabled = true;
        const prev = ((rvr.data || []).find((x) => x.student_id === id && x.surah_number === stuSel) || {}).level || 0;
        const level = b.dataset.rv === 'ok' ? Math.min(prev + 1, 3) : Math.max(prev - 1, -3);
        let { error } = await db.from('surah_revisions').upsert({ student_id: id, surah_number: stuSel, status: b.dataset.rv, level, updated_at: new Date().toISOString() });
        if (error) ({ error } = await db.from('surah_revisions').upsert({ student_id: id, surah_number: stuSel, status: b.dataset.rv, updated_at: new Date().toISOString() }));   // before the level column exists
        if (error) { console.error(error); $('#rvmsg').textContent = t('rvMissing'); b.disabled = false; return; }
        viewReview();
      }; });
      const sv = $('#stnotesave');
      if (sv) sv.onclick = async () => {
        sv.disabled = true;
        const { error } = await db.from('teacher_notes').upsert({ student_id: id, note: $('#stnote').value, updated_at: new Date().toISOString() });
        sv.disabled = false;
        $('#stnotemsg').textContent = error ? t('stuNotesMissing') : t('stuSaved');
        if (!error) noteOf[id] = $('#stnote').value;
      };
      return;
    }

    /* the list */
    seenStudents(pr.data || []);
    const q = stuQuery.trim().toLowerCase();
    const nTest = Object.values(stats).filter((st) => testIds.has(st.p.id)).length;
    if (stuFilter === 'test' && !nTest) stuFilter = 'all';
    const filters = [['all', t('fAll')], ['review', t('fReview')], ['due', t('fDue')], ['gold', t('fGold')], ['silver', t('fSilver')], ['idle', t('fIdle')], ...(nTest ? [['test', `${t('tsTab')} ${nTest}`]] : [])];
    const keep = (st) => {
      if (q && !`${st.p.full_name || ''} ${st.p.email || ''} ${st.p.phone || ''}`.toLowerCase().includes(q)) return false;
      if (stuFilter === 'test') return testIds.has(st.p.id);
      if (testIds.has(st.p.id)) return false;
      if (stuFilter === 'review') return st.pending > 0;
      if (stuFilter === 'due') return st.due > 0;
      if (stuFilter === 'gold' || stuFilter === 'silver') return planOf(st.p.id) === stuFilter;
      if (stuFilter === 'idle') return st.idle;
      return true;
    };
    const rows = Object.values(stats).filter(keep).sort((a, b) => (newStu.has(b.p.id) - newStu.has(a.p.id)) || (b.pending - a.pending) || String(b.last || '').localeCompare(String(a.last || '')));
    const card = (st) => {
      const pct = Math.min(100, Math.round(st.ayahs.size / 6236 * 1000) / 10);
      return `<button class="card stu" data-stu="${st.p.id}">
          ${avatar(st.p)}
          <div class="grow">
            <div class="stuname">${esc(st.p.full_name || '\u2014')}${newStu.has(st.p.id) && !testIds.has(st.p.id) ? `<em class="newtag">${t('nsTag')}</em>` : ''}${testTag(st.p.id)}${planTag(st.p.id)}${famTagHtml(st.p)}</div>${famLine(st.p)}
            <div class="muted small">${st.last ? `${t('stLast')}: ${fmtDate(st.last)}` : t('stNone')}</div>
            <div class="stbar" title="${pct}%"><i style="width:${Math.max(pct, st.ayahs.size ? 2 : 0)}%"></i></div>
          </div>
          <div class="stunum"><b>${st.ayahs.size.toLocaleString('en')}</b><span>${t('stApproved')}</span></div>
          <div class="stunum ${st.due ? 'hot' : ''}"><b>${st.due}</b><span>${t('stDue')}</span></div>
          <div class="stunum ${st.pending ? 'hot' : ''}"><b>${st.pending}</b><span>${t('stPending')}</span></div>
        </button>`;
    };
    app.innerHTML = `${tabs}
      <div class="stfilter"><input type="search" id="stq" value="${esc(stuQuery)}" placeholder="${esc(t('stuSearch'))}" aria-label="${esc(t('stuSearch'))}">
        <div class="chips">${filters.map((f) => `<button class="chip ${stuFilter === f[0] ? 'active' : ''}" data-sf="${f[0]}">${esc(f[1])}</button>`).join('')}</div></div>
      ${rows.length ? `<div class="stulist">${rows.map(card).join('')}</div>` : `<div class="card center muted">${nTest && nTest === Object.keys(stats).length && !q ? t('tsNone') : Object.keys(stats).length ? t('stuNoMatch') : t('noStudents')}</div>`}`;
    wireTabs();
    $$('[data-stu]').forEach((b) => { b.onclick = () => { reviewStudent = b.dataset.stu; stuTab = 'ov'; stuSel = 0; viewReview(); }; });
    $$('[data-sf]').forEach((b) => { b.onclick = () => { stuFilter = b.dataset.sf; viewReview(); }; });
    const qi = $('#stq');
    qi.oninput = () => { stuQuery = qi.value; clearTimeout(qi._t); qi._t = setTimeout(() => { viewReview().then(() => { const n = $('#stq'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }); }, 250); };
    return;
  }

  /* ---- review queue ---- */
  await loadTests();
  let q = db.from('recordings').select('*, student:profiles!student_id(full_name)');
  q = reviewTab === 'pending' ? q.eq('status', 'pending').order('created_at', { ascending: false })
    : q.neq('status', 'pending').order('reviewed_at', { ascending: false }).limit(50);
  const { data, error } = await q;
  if (error) throw error;
  const reqs = reviewTab === 'pending' ? await loadGoalReqs() : [];

  app.innerHTML = `${tabs}
    ${goalReqsHtml(reqs)}
    ${data.length ? data.map((r) => recCard(r, true)).join('') : reqs.length ? '' : `<div class="card center muted">${t('noPending')}</div>`}`;
  wireTabs();
  wireGoalReqs();
  wireRecCards();
}

/* ---------------- Huffaz on the phone: home screen button + notifications ---------------- */
let installEvt = null, pushKey, pushOn = !!store.get('push_on');   // pushKey: undefined = not asked yet, null = the teacher has not turned it on yet, false = add-notifications.sql is missing
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; fillPhone(); });
window.addEventListener('appinstalled', () => { installEvt = null; store.set('installed', '1'); fillPhone(); });
const UA = navigator.userAgent || '';
const isIOS = /iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);
const isPhone = isIOS || /Android/.test(UA);
const inAppBrowser = /FBAN|FBAV|Instagram|TikTok|musical_ly|Snapchat|Line\//.test(UA);   // opened inside Instagram, Facebook...
const isStandalone = () => navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
const pushCan = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && !(isIOS && !isStandalone());
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = (x) => Uint8Array.from(atob(x.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

async function loadPushKey() {
  if (pushKey) return pushKey;
  const { data, error } = await db.rpc('push_key');
  pushKey = error ? false : (data || null);
  return pushKey;
}
async function makePushKey() {   // the very first time, on the teacher's browser: the site gets its own keys
  const k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  const pub = b64u(await crypto.subtle.exportKey('raw', k.publicKey)), jwk = await crypto.subtle.exportKey('jwk', k.privateKey);
  const { data, error } = await db.rpc('push_setup', { p_pub: pub, p_priv: jwk.d });
  if (error || !data) throw error || new Error('push_setup');
  pushKey = data;
}
async function savePush() {
  const reg = await navigator.serviceWorker.register('/sw.js');
  await navigator.serviceWorker.ready;
  let sb = await reg.pushManager.getSubscription();
  if (sb && sb.options && sb.options.applicationServerKey && b64u(sb.options.applicationServerKey) !== pushKey) { await sb.unsubscribe(); sb = null; }
  if (!sb) sb = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: unb64u(pushKey) });
  const { error } = await db.rpc('push_save', { p_endpoint: sb.endpoint, p_p256dh: b64u(sb.getKey('p256dh')), p_auth: b64u(sb.getKey('auth')), p_lang: lang });
  if (error) throw error;
  pushOn = true; store.set('push_on', '1');
}
async function turnPushOn() {   // returns '' when it worked, or the message to show
  const perm = await Notification.requestPermission();   // must come first: iPhones allow the question only right after a tap
  if (perm !== 'granted') return t(perm === 'denied' ? 'phDenied' : 'phAskAgain');
  try {
    if (!(await loadPushKey())) { if (pushKey === null && isTeacher()) await makePushKey(); else return t('phLater'); }
    await savePush();
    saveDue(true);
    return '';
  } catch (e) { console.error(e); return t('phFail'); }
}
async function turnPushOff() {
  store.set('push_on', ''); pushOn = false;
  try {
    const reg = await navigator.serviceWorker.getRegistration(), sb = reg && await reg.pushManager.getSubscription();
    if (sb) { await db.rpc('push_remove', { p_endpoint: sb.endpoint }); await sb.unsubscribe(); }
  } catch (e) { /* nothing to remove */ }
}
let pushSynced = '';
async function syncPush() {   // once per visit: keeps this phone connected, also after its address changed
  if (!session || !store.get('push_on') || pushSynced === session.user.id) return;
  pushSynced = session.user.id;
  if (!pushCan() || Notification.permission !== 'granted') { store.set('push_on', ''); pushOn = false; fillPhone(); return; }
  try { if (await loadPushKey()) { await savePush(); saveDue(); } } catch (e) { /* next visit */ }
}
async function saveDue(force) {   // when each surah turns red on "My map", for the evening reminder
  if (!session || isTeacher() || !hasAccess() || !pushOn) return;
  const list = Object.keys(covered).map(Number).map((n) => {
    const f = rawFreshness(n), rv = revMap[n];
    if (f.state === 'none') return null;
    const left = f.state === 'due' ? 0 : CONFIG.STAGES[stageOf(revCount[n], rv && rv.level)][1] - f.days;
    const d = new Date(); d.setHours(0, 0, 0, 0);
    return { n, at: new Date(d.getTime() + (f.state === 'due' ? -Math.min(f.days, 999) : left) * DAY).toISOString() };
  }).filter(Boolean);
  const mark = session.user.id + JSON.stringify(list);
  if (!force && store.get('push_due') === mark) return;
  try { const { error } = await db.rpc('push_due_save', { p_list: list }); if (!error) store.set('push_due', mark); } catch (e) { /* next visit */ }
}

const SHARE_ICON = '<svg class="shareic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M6 11H5v10h14V11h-1"/></svg>';
function phoneSteps() {
  const list = inAppBrowser ? ['phApp1', 'phApp2', 'phApp3'] : isIOS ? ['phIos1', 'phIos2', 'phIos3', 'phIos4'] : isPhone ? ['phAnd1', 'phAnd2', 'phAnd3'] : ['phPc1', 'phPc2'];
  return `<ol class="phsteps">${list.map((k) => `<li>${t(k).replace('{share}', SHARE_ICON)}</li>`).join('')}</ol>`;
}
function phoneParts() {
  const push = pushCan() && pushKey !== false && pushKey !== undefined && (pushKey || isTeacher());
  return { push: push && !pushOn && Notification.permission !== 'denied', on: push && pushOn, denied: push && !pushOn && Notification.permission === 'denied',
    install: !isStandalone() && (!!installEvt || ((isIOS || inAppBrowser) && isPhone)) };
}
function phoneBtns(p) {
  return `${p.push ? `<button class="primary" id="phpush">${ICONS.bell || ''}${t('phOnBtn')}</button>` : ''}${p.install ? `<button class="${p.push ? '' : 'primary'}" id="phinst">${t(isPhone ? 'phAddBtn' : 'phAddPc')}</button>` : ''}`;
}
/* fills the card on the home page (#phonehome) and the one on the profile page (#phoneprof) */
async function fillPhone() {
  if (!session || !($('#phonehome') || $('#phoneprof'))) return;
  if (pushKey === undefined && pushCan()) { try { await loadPushKey(); } catch (e) { pushKey = false; } }
  if (!session) return;
  const p = phoneParts(), home = $('#phonehome'), prof = $('#phoneprof');
  if (home) {
    const snooze = +store.get('ph_later') || 0;
    if ((p.push || p.install) && Date.now() > snooze) {
      home.innerHTML = `<section class="card phcard"><img src="/huffaz-icon-192.png" alt="" width="60" height="60"><div class="grow"><h3>${t(isTeacher() ? 'phTitleT' : isPhone ? 'phTitle' : 'phTitlePc')}</h3>
        <p class="muted">${t(isTeacher() ? 'phTextT' : 'phText')}</p><div class="phbtns">${phoneBtns(p)}<button class="linkbtn" id="phlater">${t('phNot')}</button></div><div id="phmsg" aria-live="polite"></div></div></section>`;
      wirePhone(home);
      $('#phlater').onclick = () => { store.set('ph_later', String(Date.now() + 14 * DAY)); home.innerHTML = ''; };
    } else if (!home.querySelector('.msg.ok')) home.innerHTML = '';
  }
  if (prof) {
    prof.innerHTML = `<h3>${t('phCard')}</h3><p class="muted" style="margin-top:0">${t(isTeacher() ? 'phTextT' : 'phText')}</p>
      ${p.on ? `<div class="profrow"><span>${t('phNotif')}</span><button id="phoff">${t('profOn')}</button></div>` : p.denied ? `<p class="small muted">${t('phDenied')}</p>` : ''}
      <div class="phbtns">${phoneBtns(p)}</div><div id="phmsg" aria-live="polite"></div>${!p.install && !isStandalone() ? `<details class="phmore"><summary>${t(isPhone ? 'phAddBtn' : 'phAddPc')}</summary>${phoneSteps()}</details>` : ''}`;
    wirePhone(prof);
    if ($('#phoff')) $('#phoff').onclick = async (e) => { e.target.disabled = true; await turnPushOff(); fillPhone(); };
  }
}
function wirePhone(box) {
  const pb = box.querySelector('#phpush'), ib = box.querySelector('#phinst'), say = (cls, txt) => { const m = box.querySelector('#phmsg'); if (m) m.innerHTML = `<div class="msg ${cls}">${txt}</div>`; };
  if (pb) pb.onclick = async () => {
    pb.disabled = true;
    const err = await turnPushOn();
    pb.disabled = false;
    if (err) { say('err', err); return; }
    if (box.id === 'phonehome') { const again = phoneParts().install; box.querySelector('.phbtns').innerHTML = again ? phoneBtns(phoneParts()) : ''; wirePhone(box); say('ok', t('phDone')); }
    else { await fillPhone(); say('ok', t('phDone')); }
  };
  if (ib) ib.onclick = async () => {
    if (installEvt) { const ev = installEvt; installEvt = null; ev.prompt(); try { await ev.userChoice; } catch (e) { /* closed */ } fillPhone(); return; }
    const m = box.querySelector('#phmsg'); m.innerHTML = m.querySelector('.phsteps') ? '' : phoneSteps();
  };
}
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', (e) => {   // a notification was tapped while the site is open
  const u = e.data && e.data.huffazGo;
  if (typeof u !== 'string' || !/^\/(?!\/)/.test(u) || unsentRec) return;   // never leave a recording that is not sent yet
  if (u.split('?')[0] === '/review') { reviewTab = 'pending'; reviewStudent = null; }
  history.pushState(null, '', u); markNav(); route();
});

/* ---------------- start ---------------- */
async function refreshAuth(s) {
  session = s;
  const safely = async (f) => { try { await f(); } catch (e) { console.error(f.name, e); } };   // one failing request must not leave the page blank
  await safely(loadProfile);   // the others need to know if this is a teacher or a student
  await Promise.all((session ? [loadFamily, loadSub, loadCovered, loadGoalsDb] : [loadFamily, loadSub, loadCovered, loadTodo]).map((f) => safely(() => f())));   // the badges are counted by route()
  renderHeader();
  syncPush();
}

let booting = true, bootSess;
db.auth.onAuthStateChange((event, s) => {
  if (event === 'PASSWORD_RECOVERY') {
    // The person clicked the reset link in their email: show the "new password" page.
    setTimeout(async () => {
      await refreshAuth(s);
      if (path() === '/reset') route(); else { history.replaceState(null, '', '/reset'); route(); }
    }, 0);
    return;
  }
  if (unsentRec) { if (s && session && s.user.id === session.user.id) session = s; return; }   // keep the page and the recording
  if (famBusy) return;   // switching student or logging out: the page reloads by itself
  if (booting) { bootSess = s; return; }   // the site is still opening: init() below draws the page, once
  if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
    // Supabase also fires SIGNED_IN every time the tab regains focus.
    // Only redraw the page when the person really changed (log in / log out).
    const before = session && session.user ? session.user.id : null;
    const after = s && s.user ? s.user.id : null;
    if (before === after) { session = s; return; }
    setTimeout(async () => { await refreshAuth(s); route(); }, 0);
  }
});

setInterval(() => { if (session && !document.hidden && !unsentRec) loadTodo(); }, 60000);
window.addEventListener('beforeunload', (e) => { if (unsentRec) { e.preventDefault(); e.returnValue = ''; } });   // warn before leaving with an unsent recording

/* Google login through our own address (/google), so Google's page says "hifzreview.com". If anything is wrong, the older way through Supabase is used. */
const googleOld = () => db.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + '/' } });
async function googleLogin() {
  if (location.origin !== CONFIG.GOOGLE_HOME || !CONFIG.GOOGLE_CLIENT || !(window.crypto && crypto.subtle)) return googleOld();
  let q;
  try {
    const rnd = () => b64u(crypto.getRandomValues(new Uint8Array(24)));
    const nonce = rnd(), state = rnd();
    const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(nonce)))].map((x) => x.toString(16).padStart(2, '0')).join('');
    localStorage.setItem('g_login', JSON.stringify({ nonce, state, at: Date.now() }));
    q = new URLSearchParams({ client_id: CONFIG.GOOGLE_CLIENT, redirect_uri: CONFIG.GOOGLE_HOME + '/google', response_type: 'id_token', scope: 'openid email profile', nonce: hash, state, prompt: 'select_account' });
  } catch (e) { return googleOld(); }   // the browser cannot remember the login: use the older way
  location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + q);
  return {};
}
async function googleBack() {   // Google sent the person back to /google#id_token=...
  const h = new URLSearchParams(location.hash.slice(1));
  let sv = null;
  try { sv = JSON.parse(localStorage.getItem('g_login') || 'null'); localStorage.removeItem('g_login'); } catch (e) { /* nothing saved */ }
  history.replaceState(null, '', '/login');   // the answer must not stay in the address bar
  if (h.get('error') || !h.get('id_token')) return;   // cancelled: back to the login page
  if (!sv || sv.state !== h.get('state') || Date.now() - sv.at > 30 * 60000) return;   // not started here, or too old
  let error;
  try { ({ error } = await db.auth.signInWithIdToken({ provider: 'google', token: h.get('id_token'), nonce: sv.nonce })); } catch (e) { error = e; }
  if (!error) { history.replaceState(null, '', '/'); return; }
  console.error(error);
  try { await googleOld(); await new Promise((ok) => setTimeout(ok, 6000)); } catch (e) { /* the login page is shown */ }
}

(async function init() {
  if (location.hash.startsWith('#/')) { location.replace(location.hash.slice(1)); return; }   // old-style links
  applyLang();
  // Reset link from the email: works in any browser or mail app, because it carries its own one-time code
  const qs = new URLSearchParams(location.search);
  if (path() === '/reset' && qs.get('token_hash') && qs.get('type') === 'recovery') {
    try { await db.auth.verifyOtp({ token_hash: qs.get('token_hash'), type: 'recovery' }); } catch (e) { console.error(e); }
    history.replaceState(null, '', '/reset');
  }
  if (path() === '/google') await googleBack();
  // Never wait forever: if the login check or the first requests are slow, show the page anyway and finish in the background.
  const slow = (p, ms) => Promise.race([p, new Promise((ok) => setTimeout(() => ok('timeout'), ms))]);
  let sess = null;
  try { const r = await slow(db.auth.getSession(), 8000); if (r && r !== 'timeout' && r.data) sess = r.data.session; } catch (e) { console.error(e); }
  if (!sess && bootSess) sess = bootSess;   // the login check was slow, but the answer has arrived meanwhile
  bootSess = undefined;
  const done = refreshAuth(sess).catch((e) => console.error(e));
  const r2 = await slow(done, 10000);
  booting = false;
  setTimeout(playLogo, 700);
  if (bootSess !== undefined && ((bootSess && bootSess.user.id) || null) !== ((session && session.user.id) || null)) await refreshAuth(bootSess);   // logged in or out while the site was opening
  route();
  if (r2 === 'timeout') done.then(() => { if (!unsentRec) route(true); });
})();
