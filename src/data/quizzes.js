import { QUIZZES_LOCALIZED } from './quizzesLocalized.js';

export const QUIZZES = {
  calling: {
    lessonId: 'calling',
    title: 'Phone calling quiz',
    questions: [
      {
        id: 'call-q1',
        question: 'Which icon should you tap on your phone screen to dial a phone number?',
        options: [
          'The red Trash Can icon',
          'The green Phone receiver icon',
          'The blue Camera icon',
          'The Settings gear icon',
        ],
        correctIndex: 1,
        explanation:
          'The green Phone receiver icon opens your keypad and saved contacts so you can place a call.',
      },
      {
        id: 'call-q2',
        question: 'What should you do if you accidentally type a wrong digit while dialing?',
        options: [
          'Restart the whole phone',
          'Press the Call button anyway',
          'Tap the Erase / Backspace key to remove the wrong digit',
          'Delete all your contacts',
        ],
        correctIndex: 2,
        explanation:
          'The Erase key removes only the last digit so you can fix mistakes calmly without starting over.',
      },
      {
        id: 'call-q3',
        question:
          'During a call, which button lets you hear the voice more loudly without holding the phone to your ear?',
        options: ['Speaker button', 'Airplane mode', 'Flashlight button', 'Volume Down'],
        correctIndex: 0,
        explanation:
          'Tapping Speaker turns on the loudspeaker so you can hear clearly with the phone resting comfortably.',
      },
      {
        id: 'call-q4',
        question: 'Which button must you tap when your phone conversation is finished?',
        options: [
          'The green Call button',
          'The Star (*) key',
          'The red End call button',
          'The Volume Up button',
        ],
        correctIndex: 2,
        explanation:
          'Always tap the red End call button so the phone disconnects properly and stops the call timer.',
      },
    ],
  },
  messaging: {
    lessonId: 'messaging',
    title: 'Messaging quiz',
    questions: [
      {
        id: 'msg-q1',
        question: 'In a chat screen, where do the messages you sent appear?',
        options: [
          'On the right side of the chat screen',
          'They disappear immediately',
          'Inside the calculator app',
          'Only in an email',
        ],
        correctIndex: 0,
        explanation:
          'Your outgoing messages appear on the right side, while replies from family appear on the left side.',
      },
      {
        id: 'msg-q2',
        question: 'What is the easiest way to reply quickly without typing many letters?',
        options: [
          'Turn off the screen',
          'Tap a ready-made Quick Reply button',
          'Call the phone company',
          'Take a photo of the screen',
        ],
        correctIndex: 1,
        explanation:
          'Quick Reply options such as Reached home safely let you send clear messages with a single tap.',
      },
      {
        id: 'msg-q3',
        question:
          'You receive a text from an unknown number with a blue link saying Claim your ₹50,000 prize. What should you do?',
        options: [
          'Tap the blue link immediately',
          'Forward the link to all your friends',
          'Do not tap the link—delete or block the message',
          'Reply with your bank account number',
        ],
        correctIndex: 2,
        explanation:
          'Never tap blue links from unknown senders. Scammers use fake prize messages to steal personal details.',
      },
      {
        id: 'msg-q4',
        question: 'After typing your message in the text box, what must you tap to deliver it?',
        options: [
          'The Send button',
          'The Back button',
          'The Power button',
          'The Spacebar five times',
        ],
        correctIndex: 0,
        explanation:
          'Your message stays in the draft box until you press the Send button next to it.',
      },
    ],
  },
  upi: {
    lessonId: 'upi',
    title: 'Safe UPI payments quiz',
    questions: [
      {
        id: 'upi-q1',
        question:
          'When someone wants to send money to your bank account, do you need to enter your UPI PIN?',
        options: [
          'Yes, always enter your PIN to receive money',
          'No, you only enter your UPI PIN when sending or paying money',
          'Yes, but only at night',
          'Only if the caller asks politely',
        ],
        correctIndex: 1,
        explanation:
          'You never enter your UPI PIN to receive money. Entering a PIN always sends money out of your account.',
      },
      {
        id: 'upi-q2',
        question:
          'Before typing your UPI PIN at a shop, what two details should you double-check on your screen?',
        options: [
          'The verified shopkeeper name and the exact rupee amount',
          'Your Wi-Fi password and phone battery',
          'Yesterday weather forecast',
          'Your date of birth',
        ],
        correctIndex: 0,
        explanation:
          'Always verify that the payee name matches the shop and check every zero in the rupee amount before entering your PIN.',
      },
      {
        id: 'upi-q3',
        question:
          'What happens if you accidentally type ₹1,500 instead of ₹150 and confirm with your PIN?',
        options: [
          'The app automatically corrects it to ₹150',
          '₹1,500 will be sent from your bank account',
          'Your phone turns off',
          'Nothing happens',
        ],
        correctIndex: 1,
        explanation:
          'UPI transfers the exact amount typed on screen, so take a moment to check the zeros before entering your PIN.',
      },
      {
        id: 'upi-q4',
        question: 'How do you know for sure that your UPI payment has succeeded?',
        options: [
          'A green confirmation check and Payment confirmed screen appears',
          'The screen goes completely black',
          'The shopkeeper asks for your PIN again',
          'You receive a call from an unknown number',
        ],
        correctIndex: 0,
        explanation:
          'Wait calmly until you see the green check confirming Payment confirmed before closing the app.',
      },
    ],
  },
  fraud: {
    lessonId: 'fraud',
    title: 'Scam safety quiz',
    questions: [
      {
        id: 'fraud-q1',
        question:
          'A caller claims to be from your bank and asks for the 6-digit OTP sent to your phone to stop your account from closing. What should you do?',
        options: [
          'Read the 6-digit OTP aloud quickly',
          'Hang up immediately and never share the OTP',
          'Send a screenshot of the OTP',
          'Give them your debit card number too',
        ],
        correctIndex: 1,
        explanation:
          'Real bank staff will never call asking for your OTP. Scammers create false urgency to steal your money.',
      },
      {
        id: 'fraud-q2',
        question:
          'An SMS warns that your electricity will be cut tonight at 9 PM and tells you to call a mobile number. How should you respond?',
        options: [
          'Call the mobile number and pay whatever they ask',
          'Install AnyDesk or TeamViewer if they tell you to',
          'Ignore the scam SMS and check your real bill on the official office number or ask family',
          'Share your UPI PIN to verify your meter',
        ],
        correctIndex: 2,
        explanation:
          'Electricity disconnection threats via random mobile numbers are a common scam. Never install screen-sharing apps for callers.',
      },
      {
        id: 'fraud-q3',
        question:
          'Why should you never install a screen-sharing app such as AnyDesk when a stranger on a call asks?',
        options: [
          'It changes your phone wallpaper',
          'It lets the scammer see your screen, OTPs, and banking apps remotely',
          'It turns off your ringtone',
          'It makes your text larger',
        ],
        correctIndex: 1,
        explanation:
          'Screen-sharing apps show strangers everything on your phone screen, including private messages and bank OTPs.',
      },
      {
        id: 'fraud-q4',
        question:
          'In India, which official national helpline number can you call if someone faces an online financial scam?',
        options: ['1930', '9999', '1234', '0000'],
        correctIndex: 0,
        explanation:
          'Dialing 1930 (National Cyber Crime Helpline) or telling a trusted family member right away helps freeze fraudulent transfers quickly.',
      },
    ],
  },
  settings: {
    lessonId: 'settings',
    title: 'Phone settings quiz',
    questions: [
      {
        id: 'set-q1',
        question: 'Where should you go to install official software updates safely?',
        options: [
          'A pop-up ad on a website',
          'A blue link in an SMS message',
          'Inside your phone official Settings menu under Software update',
          'An unknown caller instructions',
        ],
        correctIndex: 2,
        explanation:
          'Always install system updates from the official Settings menu while connected to trusted Wi-Fi.',
      },
      {
        id: 'set-q2',
        question: 'Which screen lock PIN is the safest choice?',
        options: ['1234', '0000', 'Your birth year', 'A private 4-digit or 6-digit code such as 4827'],
        correctIndex: 3,
        explanation:
          'Avoid predictable numbers like 1234, 0000, or your birth year because strangers can guess them easily.',
      },
      {
        id: 'set-q3',
        question: 'Which setting helps you save mobile SIM data when you are at home?',
        options: ['Turning on home Wi-Fi', 'Turning brightness to zero', 'Deleting contacts', 'Airplane mode'],
        correctIndex: 0,
        explanation:
          'Connecting to your trusted home Wi-Fi saves your mobile SIM data and makes updates faster.',
      },
      {
        id: 'set-q4',
        question: 'Does an official software update inside Settings delete your family photos?',
        options: [
          'Yes, it erases everything',
          'No, official updates improve security while keeping your photos and apps',
          'Only on Sundays',
          'It deletes your phone number',
        ],
        correctIndex: 1,
        explanation:
          'Official security updates keep your personal photos, contacts, and apps intact while fixing vulnerabilities.',
      },
    ],
  },
  playstore: {
    lessonId: 'playstore',
    title: 'Play Store safety quiz',
    questions: [
      {
        id: 'ps-q1',
        question: 'What should you check right beneath an app name before tapping Install in Play Store?',
        options: [
          'Only the icon color',
          'The official developer name, star rating, and download count',
          'Your battery percentage only',
          'Your home address',
        ],
        correctIndex: 1,
        explanation:
          'Checking the official developer name (for example, National eGovernance Division for DigiLocker) protects you from lookalike apps.',
      },
      {
        id: 'ps-q2',
        question: 'Someone sends an app file (APK) over WhatsApp claiming it speeds up pension updates. What should you do?',
        options: [
          'Install it immediately',
          'Forward it to neighbours',
          'Do not install APK files from WhatsApp or SMS',
          'Enter your bank PIN inside it',
        ],
        correctIndex: 2,
        explanation:
          'Files sent directly over WhatsApp bypass Play Store safety checks and often contain spyware.',
      },
      {
        id: 'ps-q3',
        question: 'Which type of app should you never install when asked by an unknown phone caller?',
        options: [
          'Remote-control apps such as AnyDesk or QuickSupport',
          'Clock app',
          'Calculator app',
          'Weather forecast',
        ],
        correctIndex: 0,
        explanation:
          'Remote-control apps let strangers watch and tap your phone screen from afar, putting your banking apps at risk.',
      },
      {
        id: 'ps-q4',
        question: 'In Play Store, how do you know an app download is completely finished?',
        options: [
          'The phone turns off',
          'The Install button changes to Open',
          'A loud alarm rings',
          'The screen turns black',
        ],
        correctIndex: 1,
        explanation:
          'Once downloading and verifying finishes, Play Store shows the Open button so you can launch the app.',
      },
    ],
  },
  sos: {
    lessonId: 'sos',
    title: 'Emergency SOS quiz',
    questions: [
      {
        id: 'sos-q1',
        question: 'Which single national helpline number connects police, ambulance, and fire services across India?',
        options: ['112', '4444', '8888', '0101'],
        correctIndex: 0,
        explanation:
          '112 is India national all-in-one emergency helpline, alongside 108 for ambulance and 100 for police.',
      },
      {
        id: 'sos-q2',
        question: 'How can you trigger Emergency SOS quickly on most smartphones even when the screen is locked?',
        options: [
          'Tap the calendar five times',
          'Press the side Power button 3 to 5 times rapidly',
          'Turn off Wi-Fi',
          'Remove the SIM card',
        ],
        correctIndex: 1,
        explanation:
          'Pressing the Power button 3 to 5 times quickly triggers Emergency SOS even without unlocking your PIN.',
      },
      {
        id: 'sos-q3',
        question: 'When Emergency SOS activates, what helpful information does it send to your saved family contacts?',
        options: [
          'Your photo gallery',
          'Your live GPS location',
          'Your bank PIN',
          'Your Wi-Fi password',
        ],
        correctIndex: 1,
        explanation:
          'SOS sends an alert message with your live GPS map location so family members know exactly where to reach you.',
      },
      {
        id: 'sos-q4',
        question: 'What can you do if you accidentally start Emergency SOS?',
        options: [
          'Tap Cancel during the 5-second countdown before the call is placed',
          'Wait silently for an hour',
          'Uninstall the phone dialer',
          'Nothing can stop the countdown',
        ],
        correctIndex: 0,
        explanation:
          'The short 5-second countdown lets you tap Cancel calmly whenever SOS is triggered by mistake.',
      },
    ],
  },
  medical: {
    lessonId: 'medical',
    title: 'Medical ID quiz',
    questions: [
      {
        id: 'med-q1',
        question: 'Which setting must be switched ON so paramedics can read your Medical ID without knowing your PIN?',
        options: [
          'Bluetooth sharing',
          'Show when locked',
          'Airplane mode',
          'Auto-rotate screen',
        ],
        correctIndex: 1,
        explanation:
          'Turning on Show when locked makes your Medical ID visible through the Emergency button on the lock screen.',
      },
      {
        id: 'med-q2',
        question: 'Which details are most helpful to store in your phone Medical ID?',
        options: [
          'Blood group, pre-existing conditions (like diabetes), drug allergies, and emergency contacts',
          'Your debit card CVV and ATM PIN',
          'Your favourite TV channels',
          'Your shopping wishlist',
        ],
        correctIndex: 0,
        explanation:
          'Doctors need your blood group, chronic conditions, allergies, daily medicines, and family phone numbers during emergencies.',
      },
      {
        id: 'med-q3',
        question: 'If Show when locked is ON for Medical ID, can a stranger open your bank apps or photos without your PIN?',
        options: [
          'Yes, everything unlocks',
          'No, only your Medical ID and emergency contacts are visible—bank apps and photos remain locked',
          'Only during daytime',
          'Only on Wi-Fi',
        ],
        correctIndex: 1,
        explanation:
          'Only the read-only Medical ID card and emergency dialer open from the lock screen; your private apps stay locked.',
      },
      {
        id: 'med-q4',
        question: 'Where on a locked phone should a helper tap to view your saved Medical ID?',
        options: [
          'The Emergency button at the bottom of the lock screen',
          'The Play Store icon',
          'The Camera shutter',
          'The Calculator',
        ],
        correctIndex: 0,
        explanation:
          'Tapping Emergency on the lock screen shows Medical ID so responders can read critical health details right away.',
      },
    ],
  },
  linkclicked: {
    lessonId: 'linkclicked',
    title: 'After-click scam recovery quiz',
    questions: [
      {
        id: 'lc-q1',
        question: 'You accidentally tapped a suspicious link and a form opened asking for details. What should you do first?',
        options: [
          'Fill in your name only',
          'Close the page immediately and enter nothing more',
          'Forward the link to friends to check',
          'Pay ₹10 to cancel it',
        ],
        correctIndex: 1,
        explanation:
          'Closing the page right away without typing anything prevents scammers from collecting your details.',
      },
      {
        id: 'lc-q2',
        question: 'If you already entered bank details, UPI PIN, or an OTP on a fake page, what should you do immediately?',
        options: [
          'Wait three days to see what happens',
          'Call your bank official helpline immediately to block your card or UPI',
          'Uninstall WhatsApp',
          'Turn off phone brightness',
        ],
        correctIndex: 1,
        explanation:
          'Calling your bank right away lets them freeze your card, UPI, or account before more money moves.',
      },
      {
        id: 'lc-q3',
        question: 'Where should you report online financial fraud in India as fast as possible?',
        options: [
          'Helpline 1930 or cybercrime.gov.in',
          'A random comment section online',
          'Any number that texts you offering help',
          'Wait until next month',
        ],
        correctIndex: 0,
        explanation:
          'Calling 1930 or filing on cybercrime.gov.in quickly helps authorities freeze the fraudulent transaction.',
      },
      {
        id: 'lc-q4',
        question: 'If the suspicious link installed an unknown app on your phone, what is the safest next step?',
        options: [
          'Leave the app installed',
          'Uninstall the unknown app and change passwords from another trusted device',
          'Share your OTP with the app',
          'Use the same password everywhere',
        ],
        correctIndex: 1,
        explanation:
          'Uninstalling the unknown app and changing passwords from a separate clean device locks out attackers.',
      },
      {
        id: 'lc-q5',
        question: 'Someone messages you offering to recover your stolen money if you pay a ₹2,000 fee. How should you respond?',
        options: [
          'Pay the ₹2,000 fee quickly',
          'Share your bank login with them',
          'Never pay—this is a second scam targeting victims',
          'Send a gift card',
        ],
        correctIndex: 2,
        explanation:
          'Genuine banks and government cyber helplines never ask for a recovery fee. Anyone asking for money to recover money is a scammer.',
      },
    ],
  },
};

export function getQuizzes(lang = 'en') {
  const loc = QUIZZES_LOCALIZED[lang];
  if (!loc) return QUIZZES;

  const result = {};
  for (const [key, quiz] of Object.entries(QUIZZES)) {
    const tr = loc[key];
    if (!tr) {
      result[key] = quiz;
    } else {
      result[key] = {
        ...quiz,
        title: tr.title || quiz.title,
        questions: quiz.questions.map((q, idx) => ({
          ...q,
          ...(tr.questions?.[idx] || {}),
        })),
      };
    }
  }
  return result;
}
