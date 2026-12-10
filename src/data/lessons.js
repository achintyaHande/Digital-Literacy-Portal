import { LESSONS_LOCALIZED } from './lessonsLocalized';

export const LESSONS = [
  {
    id: 'calling',
    code: '01',
    title: 'Making and answering phone calls',
    shortTitle: 'Phone calling',
    iconName: 'phone',
    duration: '3 min read',
    summary:
      'Dial a 10-digit number, call saved family contacts, toggle speakerphone, and end a call cleanly.',
    ruleLead: 'Do not worry if you tap the wrong digit. Use Backspace to erase, and ',
    ruleUnderline: 'press the red End button',
    ruleTail: ' whenever you want to stop a call.',
    goldenRule:
      'Do not worry if you tap the wrong digit. Use Backspace to erase, and press the red End button whenever you want to stop a call.',
    simulatorMeta: {
      targetNumber: '9876543210',
      contactName: 'Anita (Daughter)',
      taskInstruction:
        'Select the quick contact Anita (Daughter) or dial 98765 43210 on the keypad, then press Call. Toggle Speaker and finish with End call.',
    },
    steps: [
      {
        stepNumber: 1,
        code: '01',
        title: 'Find the green Phone icon',
        description:
          'On your smartphone home screen, locate the green telephone icon and tap it once lightly.',
        tip: 'Tap gently—a touchscreen responds to light skin contact rather than pressure.',
      },
      {
        stepNumber: 2,
        code: '02',
        title: 'Dial the 10-digit number or pick a saved contact',
        description:
          'Type a 10-digit mobile number on the keypad, or tap a saved family entry such as Anita (Daughter).',
        tip: 'Check the number shown at the top before calling. Use Erase if a digit is wrong.',
      },
      {
        stepNumber: 3,
        code: '03',
        title: 'Tap Call and use Speakerphone',
        description:
          'Press the Call button to start ringing. If the voice sounds quiet, tap Speaker so it plays aloud.',
        tip: 'Hold the top edge near your ear, or rest the phone on a table with Speaker turned on.',
      },
      {
        stepNumber: 4,
        code: '04',
        title: 'Tap End call when finished',
        description:
          'After saying goodbye, tap the red End call button at the bottom to close the line.',
        tip: 'Wait until the call timer disappears so you know the call has disconnected.',
      },
    ],
    speechText:
      'Lesson 1: Making and answering phone calls. Step 1: Find the green Phone icon on your home screen and tap it gently. Step 2: Dial the 10-digit mobile number on the keypad, or select a saved contact such as Anita, your daughter. If you type a wrong digit, press Erase to fix it. Step 3: Tap Call. If you want louder sound, tap Speaker during the call. Step 4: When your conversation ends, tap the red End call button to disconnect. Safety rule: do not worry if you tap a wrong digit—you can always erase digits or press the red End button to stop a call.',
  },
  {
    id: 'messaging',
    code: '02',
    title: 'Sending text and WhatsApp messages',
    shortTitle: 'Messaging',
    iconName: 'message',
    duration: '3 min read',
    summary:
      'Send short updates to family members, read incoming replies, and avoid unsafe links in texts.',
    ruleLead: '',
    ruleUnderline: 'Never tap blue links',
    ruleTail:
      ' inside messages from unknown numbers, even if they mention a prize or pension update.',
    goldenRule:
      'Never tap blue links inside messages from unknown numbers, even if they mention a prize or pension update.',
    simulatorMeta: {
      targetContact: 'Rohan (Grandson)',
      taskInstruction:
        'Open the conversation with Rohan (Grandson). Tap a quick reply or type a short note, then press Send.',
    },
    steps: [
      {
        stepNumber: 1,
        code: '01',
        title: 'Open the Messages app',
        description:
          'Tap the speech-bubble icon on your home screen to view your list of family conversations.',
        tip: 'Your most recent chats appear at the top of the list.',
      },
      {
        stepNumber: 2,
        code: '02',
        title: 'Select a family contact',
        description:
          'Tap the person you want to write to, such as Rohan (Grandson), to view previous messages.',
        tip: 'Messages you send sit on the right; their replies sit on the left.',
      },
      {
        stepNumber: 3,
        code: '03',
        title: 'Type a message or pick a quick reply',
        description:
          'Tap the text box to type your own words, or choose a ready-made reply such as Reached home safely.',
        tip: 'Quick replies save typing time and avoid spelling errors.',
      },
      {
        stepNumber: 4,
        code: '04',
        title: 'Press the Send button',
        description:
          'Check your words once, then tap Send next to the text box. Your message appears in the thread.',
        tip: 'Double checkmarks indicate that the message reached the recipient phone.',
      },
    ],
    speechText:
      'Lesson 2: Sending text and WhatsApp messages. Step 1: Open the Messages app by tapping the speech-bubble icon. Step 2: Tap a family contact, such as Rohan, your grandson. Their messages appear on the left, and yours appear on the right. Step 3: Tap inside the message box to type, or choose a ready-made quick reply like Reached home safely. Step 4: Press Send to deliver your message. Safety rule: never tap blue links inside messages from unknown numbers, even if they mention a prize or urgent bank update.',
  },
  {
    id: 'upi',
    code: '03',
    title: 'Safe UPI and QR code payments',
    shortTitle: 'UPI payments',
    iconName: 'indian-rupee',
    duration: '4 min read',
    summary:
      'Pay trusted neighbourhood shops safely by verifying the payee name, amount zeros, and your 4-digit PIN.',
    ruleLead: 'You ',
    ruleUnderline: 'never enter your UPI PIN to receive money',
    ruleTail: '. Entering a PIN only sends money out of your bank account.',
    goldenRule:
      'You never enter your UPI PIN to receive money. Entering a PIN only sends money out of your bank account.',
    simulatorMeta: {
      demoPin: '1234',
      defaultPayee: 'Sharma Medical Store',
      taskInstruction:
        'Choose Sharma Medical Store or Fresh Mart Grocery, confirm ₹150, read the safety note, enter demo PIN 1234, and confirm payment.',
    },
    steps: [
      {
        stepNumber: 1,
        code: '01',
        title: 'Open the UPI app and select payee',
        description:
          'Open your trusted UPI app and choose Scan QR at the counter or pick a verified shop.',
        tip: 'Check that a printed QR sticker has not been pasted over another sticker.',
      },
      {
        stepNumber: 2,
        code: '02',
        title: 'Verify the shopkeeper name on screen',
        description:
          'Before typing any amount, read the verified business name displayed at the top, such as Sharma Medical Store.',
        tip: 'Ask the shopkeeper to confirm the name shown if anything looks unfamiliar.',
      },
      {
        stepNumber: 3,
        code: '03',
        title: 'Enter the exact rupee amount',
        description:
          'Type the bill amount (for example, ₹150) and count the zeros carefully so 150 never becomes 1500.',
        tip: 'Take your time checking every digit before moving forward.',
      },
      {
        stepNumber: 4,
        code: '04',
        title: 'Enter your 4-digit PIN and wait for confirmation',
        description:
          'Shield the screen from bystanders, enter your secret 4-digit UPI PIN, and wait for the Payment confirmed screen.',
        tip: 'Keep your UPI PIN private from everyone, including bank callers.',
      },
    ],
    speechText:
      'Lesson 3: Safe UPI and QR code payments. Step 1: Open your UPI app and choose Scan QR or select a verified store. Step 2: Check the verified shopkeeper name shown on screen before paying. Step 3: Enter the exact rupee amount and check the zeros carefully so 150 does not become 1500. Step 4: Enter your secret 4-digit UPI PIN privately and wait for the Payment confirmed screen. Safety rule: you never enter your UPI PIN to receive money. Your PIN only sends money out of your account.',
  },
  {
    id: 'fraud',
    code: '04',
    title: 'Spotting OTP scams and fake calls',
    shortTitle: 'Scam safety',
    iconName: 'shield',
    duration: '4 min read',
    summary:
      'Recognize fake bank KYC blocks, electricity disconnection threats, and fake OTP requests so you stop scammers early.',
    ruleLead: 'No bank, police officer, or electricity board will ever ',
    ruleUnderline: 'call to ask for your 6-digit OTP',
    ruleTail: ' or UPI PIN.',
    goldenRule:
      'No bank, police officer, or electricity board will ever call to ask for your 6-digit OTP, ATM PIN, or UPI PIN.',
    simulatorMeta: {
      taskInstruction:
        'Inspect the incoming bank alert on the phone screen and choose Block and report scammer instead of sharing your OTP.',
    },
    steps: [
      {
        stepNumber: 1,
        code: '01',
        title: 'Spot fake bank KYC or account-blocked texts',
        description:
          'Scammers send urgent texts warning that your account will close unless you tap a link. Banks do not request KYC via random links.',
        tip: 'Visit your branch in person or call the official number printed on the back of your card.',
      },
      {
        stepNumber: 2,
        code: '02',
        title: 'Ignore fake electricity disconnection calls',
        description:
          'Fraudsters claim power will be cut tonight unless you pay immediately or install a remote screen app.',
        tip: 'Never install screen-sharing apps such as AnyDesk or TeamViewer at a caller request.',
      },
      {
        stepNumber: 3,
        code: '03',
        title: 'Refuse prize and refund PIN traps',
        description:
          'If anyone says you won a lottery or must enter your UPI PIN to receive a refund, end the call immediately.',
        tip: 'An offer that demands urgency or secrecy is a warning sign.',
      },
      {
        stepNumber: 4,
        code: '04',
        title: 'Hang up, keep OTP secret, and verify on 1930',
        description:
          'Treat your 6-digit OTP like a house key. Hang up calmly, check with family, or call India cyber helpline 1930 if worried.',
        tip: 'Ending an unexpected call abruptly is always acceptable when protecting your savings.',
      },
    ],
    speechText:
      'Lesson 4: Spotting OTP scams and fake calls. Safety rule: no bank, government office, or electricity board will ever call you to ask for your 6-digit OTP or UPI PIN. Step 1: Watch out for fake bank KYC or account blocked messages with clickable links. Always verify at your real bank branch. Step 2: Ignore fake electricity disconnection calls asking you to pay immediately or download screen-sharing apps. Step 3: Refuse fake lottery or refund calls that tell you to enter your UPI PIN to receive money. Step 4: Hang up immediately, never share your OTP, and ask a trusted family member to verify. In India, you can report cyber fraud on helpline 1930.',
  },
  {
    id: 'settings',
    code: '05',
    title: 'Essential phone settings and security',
    shortTitle: 'Settings',
    iconName: 'settings',
    duration: '4 min read',
    summary:
      'Manage Wi-Fi and mobile data, set a strong 4-digit screen lock PIN, and install official software updates safely.',
    ruleLead: 'Only install software updates from your ',
    ruleUnderline: 'official Settings menu',
    ruleTail: ', never from pop-up ads or links inside messages.',
    goldenRule:
      'Only install software updates from your official Settings menu, never from pop-up ads or links inside messages.',
    simulatorMeta: {
      taskInstruction:
        'Inside Phone settings, toggle Wi-Fi or Mobile data, set a stronger 4-digit lock PIN (such as 4827), and install the official software update.',
    },
    steps: [
      {
        stepNumber: 1,
        code: '01',
        title: 'Manage Wi-Fi and mobile data toggles',
        description:
          'Open Settings and tap Network or Connections. Use Wi-Fi at home to save SIM data, and turn Mobile data on when stepping outside.',
        tip: 'Turning off mobile data on unknown Wi-Fi or switching to home Wi-Fi keeps updates fast and free.',
      },
      {
        stepNumber: 2,
        code: '02',
        title: 'Set a strong screen lock PIN or password',
        description:
          'Open Security or Lock screen in Settings and set a 4-digit or 6-digit PIN so strangers cannot open your banking apps if the phone is misplaced.',
        tip: 'Avoid easy guesses such as 1234, 0000, or your birth year. Write a backup hint in a private home diary.',
      },
      {
        stepNumber: 3,
        code: '03',
        title: 'Check for official software updates',
        description:
          'Open System or Software update inside Settings while connected to home Wi-Fi with your battery above 50 percent, then tap Install.',
        tip: 'Official updates fix security holes and keep banking apps safe without deleting your photos.',
      },
      {
        stepNumber: 4,
        code: '04',
        title: 'Adjust text size and screen brightness',
        description:
          'Under Display settings, slide Text size larger and enable comfortable brightness so buttons and messages stay clear.',
        tip: 'Comfortable text size prevents accidental taps on small links.',
      },
    ],
    speechText:
      'Lesson 5: Essential phone settings and security. Step 1: Open Settings to toggle Wi-Fi at home and Mobile data when outside. Step 2: Under Lock screen or Security, set a strong 4-digit or 6-digit screen lock PIN, avoiding easy numbers like 1234 or 0000. Step 3: Under Software update inside Settings, install official updates over Wi-Fi to keep your phone protected. Step 4: Adjust Display text size and brightness so every screen is comfortable to read. Safety rule: only install software updates from your official Settings menu, never from pop-up ads or message links.',
  },
  {
    id: 'playstore',
    code: '06',
    title: 'Using the Play Store safely',
    shortTitle: 'Play Store',
    iconName: 'download',
    duration: '3 min read',
    summary:
      'Search for apps cleanly, verify the official developer name and ratings, and avoid lookalike or remote-access scams.',
    ruleLead: 'Before tapping Install, always ',
    ruleUnderline: 'verify the official developer name',
    ruleTail: ' and never download apps sent as file links in WhatsApp.',
    goldenRule:
      'Before tapping Install, always verify the official developer name and never download apps sent as file links in WhatsApp.',
    simulatorMeta: {
      taskInstruction:
        'Compare the two search results in Play Store. Avoid the suspicious helper app and tap Install on the official DigiLocker app.',
    },
    steps: [
      {
        stepNumber: 1,
        code: '01',
        title: 'Open the Play Store and search by exact name',
        description:
          'Tap the Play Store icon on your phone, tap the top Search bar, and type the exact app name you want, such as DigiLocker or WhatsApp.',
        tip: 'Stick to well-known official apps recommended by family or your bank.',
      },
      {
        stepNumber: 2,
        code: '02',
        title: 'Check the developer name, rating, and downloads',
        description:
          'Look just below the app title to confirm the real publisher, such as National eGovernance Division for DigiLocker, high star ratings, and millions of downloads.',
        tip: 'Scam lookalikes often use vague names, spelling mistakes, and low star ratings.',
      },
      {
        stepNumber: 3,
        code: '03',
        title: 'Tap Install and wait for Open',
        description:
          'Tap Install once and wait calmly while the circle finishes downloading. When the button changes to Open, the app is ready.',
        tip: 'Never install APK files sent over WhatsApp or SMS, because they bypass Play Store safety checks.',
      },
      {
        stepNumber: 4,
        code: '04',
        title: 'Refuse remote-control or fake cleaner apps',
        description:
          'Do not install AnyDesk, TeamViewer, QuickSupport, or urgent KYC helper apps if a caller on the phone asks you to.',
        tip: 'Uninstall unused apps anytime by opening the app page in Play Store and tapping Uninstall.',
      },
    ],
    speechText:
      'Lesson 6: Using the Play Store safely. Step 1: Open Play Store and type the exact app name in the search bar, such as DigiLocker. Step 2: Check the developer name, star rating, and download count right under the app title. Step 3: Tap Install and wait until the button turns to Open. Never install app files sent via WhatsApp or SMS. Step 4: Refuse fake phone cleaner apps or remote-access apps like AnyDesk if a stranger asks on a call. Safety rule: always verify the official developer name before installing any app.',
  },
  {
    id: 'sos',
    code: '07',
    title: 'Emergency SOS training',
    shortTitle: 'Emergency SOS',
    iconName: 'bell-ring',
    duration: '4 min read',
    summary:
      'Trigger Emergency SOS with the power button, save trusted family contacts, and cancel false alarms during the countdown.',
    ruleLead: 'Rapidly pressing the power button ',
    ruleUnderline: 'calls 112 and shares your location',
    ruleTail: ' with saved emergency contacts even when your phone is locked.',
    goldenRule:
      'Rapidly pressing the power button calls 112 and shares your location with saved emergency contacts even when your phone is locked.',
    simulatorMeta: {
      taskInstruction:
        'Practice pressing the simulated Power button 3 times rapidly to start the SOS countdown, test cancelling or sending, and confirm the alert.',
    },
    steps: [
      {
        stepNumber: 1,
        code: '01',
        title: 'Know key emergency numbers in India',
        description:
          'Save and remember 112 for all emergencies, 108 for ambulance, 100 for police, and 101 for fire.',
        tip: '112 connects police, ambulance, and fire services through one national helpline.',
      },
      {
        stepNumber: 2,
        code: '02',
        title: 'Learn the Power button SOS shortcut',
        description:
          'On most Android and iPhone devices, pressing the side Power button 3 to 5 times quickly triggers Emergency SOS without unlocking the screen.',
        tip: 'Enable Emergency SOS once in Settings under Safety and emergency so it works automatically.',
      },
      {
        stepNumber: 3,
        code: '03',
        title: 'Add 1 or 2 trusted family emergency contacts',
        description:
          'Under Safety and emergency in Settings, add your daughter, son, or neighbour so SOS texts them your live GPS map location.',
        tip: 'Tell your chosen family members once that they are saved as your emergency contacts.',
      },
      {
        stepNumber: 4,
        code: '04',
        title: 'Use the 5-second countdown to cancel false triggers',
        description:
          'A loud countdown runs for 5 seconds before dialing 112. If you pressed the button by accident, tap Cancel calmly.',
        tip: 'Practicing the countdown in this simulator ensures you stay calm if it ever rings.',
      },
    ],
    speechText:
      'Lesson 7: Emergency SOS training. Step 1: Remember key emergency numbers: 112 for national emergency, 108 for ambulance, 100 for police, and 101 for fire. Step 2: Pressing the side Power button 3 to 5 times quickly triggers Emergency SOS even when your screen is locked. Step 3: Save one or two trusted family members as Emergency contacts in Settings so SOS sends them your live GPS location. Step 4: A 5-second countdown gives you time to cancel if triggered by mistake. Safety rule: rapidly pressing the power button calls 112 and shares your location with saved emergency contacts.',
  },
  {
    id: 'medical',
    code: '08',
    title: 'Adding Medical ID for lock-screen access',
    shortTitle: 'Medical ID',
    iconName: 'heart-pulse',
    duration: '4 min read',
    summary:
      'Store pre-existing conditions, allergies, blood group, and doctor contacts so paramedics can view them without your PIN.',
    ruleLead: '',
    ruleUnderline: 'Turn on Show when locked',
    ruleTail:
      ' so doctors or helpers can view your Medical ID from the Emergency button without knowing your screen PIN.',
    goldenRule:
      'Turn on Show when locked so doctors or helpers can view your Medical ID from the Emergency button without knowing your screen PIN.',
    simulatorMeta: {
      taskInstruction:
        'Select your blood group, enter a pre-existing condition, turn ON Show when locked, tap Save and preview lock screen, then tap Emergency to verify.',
    },
    steps: [
      {
        stepNumber: 1,
        code: '01',
        title: 'Open Medical information in Settings or Health',
        description:
          'On Android, open Settings, tap Safety and emergency, and select Medical information. On iPhone, open the Health app and tap Medical ID.',
        tip: 'Updating this once takes two minutes and stays saved offline inside your phone.',
      },
      {
        stepNumber: 2,
        code: '02',
        title: 'List pre-existing conditions, blood group, and allergies',
        description:
          'Enter key medical facts such as Type 2 Diabetes, Hypertension, heart stent, blood group (for example O+), and drug allergies such as Penicillin.',
        tip: 'Include daily blood-thinning or blood-pressure medicines so paramedics treat you safely.',
      },
      {
        stepNumber: 3,
        code: '03',
        title: 'Link an emergency family or doctor contact',
        description:
          'Add your primary family contact number so hospital staff or helpers can call your family directly from the lock screen.',
        tip: 'Keep the phone number updated whenever a family member changes numbers.',
      },
      {
        stepNumber: 4,
        code: '04',
        title: 'Turn on Show when locked and test it',
        description:
          'Switch on Show when locked, lock your phone, tap Emergency at the bottom, and tap Medical ID to confirm anyone can read it without a PIN.',
        tip: 'Only your medical card and emergency contacts appear—your messages, photos, and bank apps stay locked.',
      },
    ],
    speechText:
      'Lesson 8: Adding Medical ID for lock-screen access. Step 1: Open Settings, Safety and emergency, and tap Medical information, or open Medical ID in the Health app on iPhone. Step 2: Enter your blood group, pre-existing conditions like diabetes or high blood pressure, allergies, and daily medicines. Step 3: Add a trusted family member as your emergency contact. Step 4: Turn on Show when locked and test it by tapping Emergency on the locked screen. Safety rule: turn on Show when locked so doctors or helpers can view your Medical ID without needing your screen PIN, while your bank apps stay private.',
  },
];

export function getLessons(lang = 'en') {
  const loc = LESSONS_LOCALIZED[lang];
  if (!loc) return LESSONS;

  return LESSONS.map((lesson) => {
    const tr = loc[lesson.id];
    if (!tr) return lesson;

    return {
      ...lesson,
      ...tr,
      simulatorMeta: {
        ...lesson.simulatorMeta,
        taskInstruction: tr.taskInstruction || lesson.simulatorMeta.taskInstruction,
      },
      steps: lesson.steps.map((step, idx) => ({
        ...step,
        ...(tr.steps?.[idx] || {}),
      })),
    };
  });
}

export function getLessonMap(lang = 'en') {
  return Object.fromEntries(getLessons(lang).map((lesson) => [lesson.id, lesson]));
}

export const LESSON_MAP = Object.fromEntries(LESSONS.map((lesson) => [lesson.id, lesson]));
