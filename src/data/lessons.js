import { LESSONS_LOCALIZED } from './lessonsLocalized.js';

/**
 * Pick platform-specific steps when available, falling back to universal "common" steps.
 */
export function resolveLessonSteps(stepsObj, phoneType = 'unsure') {
  if (Array.isArray(stepsObj)) return stepsObj;
  if (!stepsObj || typeof stepsObj !== 'object') return [];
  if (phoneType === 'ios' && Array.isArray(stepsObj.ios)) return stepsObj.ios;
  if (phoneType === 'android' && Array.isArray(stepsObj.android)) return stepsObj.android;
  return stepsObj.common || [];
}

function buildSpeechText(title, steps, goldenRule) {
  const stepSentences = steps
    .map((step) => `Step ${step.stepNumber}: ${step.title}. ${step.description}`)
    .join(' ');
  return `${title}. ${stepSentences} Safety rule: ${goldenRule}`;
}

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
    steps: {
      common: [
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
      android: [
        {
          stepNumber: 1,
          code: '01',
          title: 'Open the Phone app on Android',
          description:
            'Tap the green or blue Phone icon on your Android home screen or app drawer.',
          tip: 'On Samsung or Redmi phones, the Phone icon sits in the bottom dock.',
        },
        {
          stepNumber: 2,
          code: '02',
          title: 'Choose Contacts or tap the Keypad button',
          description:
            'Tap Contacts to pick Anita (Daughter), or tap the round Keypad icon at the bottom to dial 10 digits.',
          tip: 'Use the Backspace key beside the number if you enter a wrong digit.',
        },
        {
          stepNumber: 3,
          code: '03',
          title: 'Tap the green Call button and toggle Speaker',
          description:
            'Press Call. Once connected, tap the Speaker tile in the middle grid to hear loudly.',
          tip: 'When Speaker turns bright or highlighted, the sound plays from the loudspeaker.',
        },
        {
          stepNumber: 4,
          code: '04',
          title: 'Tap the red End call button',
          description:
            'When finished speaking, press the round red End button at the bottom center.',
          tip: 'Wait for the call screen to close before putting your phone in your pocket.',
        },
      ],
      ios: [
        {
          stepNumber: 1,
          code: '01',
          title: 'Open the green Phone app on iPhone',
          description:
            'Tap the green Phone icon on the bottom dock of your iPhone home screen.',
          tip: 'Swipe gently from the bottom edge if you need to return to the Home Screen first.',
        },
        {
          stepNumber: 2,
          code: '02',
          title: 'Use the bottom tabs: Contacts or Keypad',
          description:
            'Tap Contacts at the bottom to select Anita (Daughter), or tap Keypad to type a 10-digit number.',
          tip: 'Check the digits above the keypad; tap the grey delete arrow to erase one digit.',
        },
        {
          stepNumber: 3,
          code: '03',
          title: 'Tap the green Call button and Speaker',
          description:
            'Tap the green Phone button to dial. During the call, tap the Speaker icon (marked Audio/Speaker).',
          tip: 'On iPhone, Speaker turns bright white when active.',
        },
        {
          stepNumber: 4,
          code: '04',
          title: 'Tap the red End button',
          description:
            'Tap the round red button at the bottom of the iPhone call screen when you finish talking.',
          tip: 'If the screen dimmed near your ear, move the phone away so the red button reappears.',
        },
      ],
    },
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
    steps: {
      common: [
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
      android: [
        {
          stepNumber: 1,
          code: '01',
          title: 'Open Messages or WhatsApp on Android',
          description:
            'Tap the blue Messages bubble (or green WhatsApp icon) on your Android home screen.',
          tip: 'Unread messages show a small number dot on the right side of the chat row.',
        },
        {
          stepNumber: 2,
          code: '02',
          title: 'Tap a family chat or Start chat',
          description:
            'Tap Rohan (Grandson) from the list, or tap the Start chat button in the bottom-right corner.',
          tip: 'Your sent bubbles appear on the right; incoming messages appear on the left.',
        },
        {
          stepNumber: 3,
          code: '03',
          title: 'Type in the bottom box or use Quick Reply',
          description:
            'Tap inside Text message at the bottom to open the keyboard, or choose a suggested reply chip.',
          tip: 'Tap the microphone icon on the keyboard if you prefer speaking your message.',
        },
        {
          stepNumber: 4,
          code: '04',
          title: 'Tap the Send arrow',
          description:
            'Tap the paper-plane Send arrow on the right edge of the typing box to deliver your message.',
          tip: 'Wait a moment until your message bubble moves up into the conversation.',
        },
      ],
      ios: [
        {
          stepNumber: 1,
          code: '01',
          title: 'Open the green Messages app on iPhone',
          description:
            'Tap the green Messages speech-bubble icon on your iPhone home screen (or WhatsApp).',
          tip: 'Blue bubbles in iPhone Messages are iMessage; green bubbles are standard SMS.',
        },
        {
          stepNumber: 2,
          code: '02',
          title: 'Tap a family chat or top-right Compose icon',
          description:
            'Select Rohan (Grandson) from the list, or tap the square-and-pencil icon at the top right for a new message.',
          tip: 'Use the Search bar at the top of Messages to find any family name quickly.',
        },
        {
          stepNumber: 3,
          code: '03',
          title: 'Tap the iMessage / Text box at the bottom',
          description:
            'Tap the rounded typing bar above the keyboard and write a short reply or choose a quick reply.',
          tip: 'Tap the Dictation microphone at the bottom-right of the keyboard to speak text.',
        },
        {
          stepNumber: 4,
          code: '04',
          title: 'Tap the upward Send arrow',
          description:
            'Press the blue or green upward arrow inside the right side of the text box to send.',
          tip: 'Delivered appears below your message once it reaches their phone.',
        },
      ],
    },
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
    steps: {
      common: [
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
    },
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
    steps: {
      common: [
        {
          stepNumber: 1,
          code: '01',
          iconName: 'shield',
          title: 'Spot fake bank, Aadhaar, or PM-KISAN KYC calls',
          description:
            'Scammers pretend to be from your bank (SBI, Gramin Bank), Aadhaar center, or PM-KISAN desk and warn that your pension or account will stop unless you share an OTP or tap a link.',
          tip: 'Visit your bank branch, CSC center, or Gram Panchayat office in person, or call the number on the back of your passbook or ATM card.',
        },
        {
          stepNumber: 2,
          code: '02',
          iconName: 'zap',
          title: 'Ignore fake electricity disconnection threats',
          description:
            'Fraudsters call or send an SMS claiming your home or farm pump electricity will be cut tonight unless you pay immediately or install a remote screen app.',
          tip: 'Never install screen-sharing apps such as AnyDesk or TeamViewer at a caller request. Check your real meter bill at the local electricity office.',
        },
        {
          stepNumber: 3,
          code: '03',
          iconName: 'gift',
          title: 'Refuse fake subsidy, ration, and prize PIN traps',
          description:
            'Messages promising a free tractor, crop subsidy, ration bonus, or lottery prize and asking you to scan a QR code or enter your UPI PIN are always traps.',
          tip: 'Government subsidies come directly to your linked bank account; you never scan a QR code or enter a UPI PIN to receive money.',
        },
        {
          stepNumber: 4,
          code: '04',
          iconName: 'phone-call',
          title: 'Hang up, keep OTP secret, and verify on 1930',
          description:
            'Treat your 6-digit OTP like a house key. Hang up calmly, check with family or your local bank/CSC helper, or call India cyber helpline 1930.',
          tip: 'Ending an unexpected call abruptly is always acceptable when protecting your savings.',
        },
      ],
    },
    speechText:
      'Lesson 4: Spotting OTP scams and fake calls. Safety rule: no bank, government office, or electricity board will ever call you to ask for your 6-digit OTP or UPI PIN. Step 1: Watch out for fake bank, Aadhaar, or PM-KISAN KYC calls and messages with links. Always verify at your real bank branch or CSC center. Step 2: Ignore fake home or farm electricity disconnection threats asking you to pay immediately or download screen-sharing apps. Step 3: Refuse fake crop subsidy, ration bonus, or lottery prize messages that ask you to enter your UPI PIN. Step 4: Hang up immediately, never share your OTP, and ask family or report on helpline 1930.',
  },
  {
    id: 'settings',
    code: '05',
    title: 'Essential phone settings and security',
    shortTitle: 'Settings',
    iconName: 'settings',
    duration: '4 min read',
    summary:
      'Use the Settings search bar on any phone to find Wi-Fi, mobile data, screen lock PIN, and software updates safely.',
    ruleLead: 'Only install software updates from your ',
    ruleUnderline: 'official Settings menu',
    ruleTail: ', never from pop-up ads or links inside messages.',
    goldenRule:
      'Only install software updates from your official Settings menu, never from pop-up ads or links inside messages.',
    simulatorMeta: {
      taskInstruction:
        'Try typing Wi-Fi, PIN, or Update in the Settings search bar, toggle Wi-Fi or Mobile data, set a 4-digit lock PIN (such as 4827), and install the official update.',
    },
    steps: {
      common: [
        {
          stepNumber: 1,
          code: '01',
          title: 'Use the Settings search bar first',
          description:
            'Open Settings, tap the search bar and type what you need—such as Wi-Fi, PIN, or Update. This works on iPhone, Samsung, Redmi, Vivo, and Pixel.',
          tip: 'Because every phone arranges menus slightly differently, searching by word saves time.',
        },
        {
          stepNumber: 2,
          code: '02',
          title: 'Manage Wi-Fi and mobile data toggles',
          description:
            'Type Wi-Fi or Mobile data in Settings. Keep Wi-Fi on at home to save SIM data, and turn Mobile data on when stepping outside.',
          tip: 'Connected home Wi-Fi keeps updates fast and avoids extra SIM charges.',
        },
        {
          stepNumber: 3,
          code: '03',
          title: 'Set a strong screen lock PIN or passcode',
          description:
            'Search for PIN, Lock, or Passcode in Settings and choose a 4-digit or 6-digit code so strangers cannot open your banking apps.',
          tip: 'Avoid easy guesses such as 1234, 0000, or your birth year. Write a hint in a private home diary.',
        },
        {
          stepNumber: 4,
          code: '04',
          title: 'Check for official software updates',
          description:
            'Search for Update inside Settings while on home Wi-Fi with battery above 50 percent, then tap Install.',
          tip: 'Official updates fix security holes while keeping your photos and contacts safe.',
        },
      ],
      android: [
        {
          stepNumber: 1,
          code: '01',
          title: 'Open Android Settings and tap the top Search icon',
          description:
            'Open the gear-shaped Settings app, tap the Search settings bar at the top, and type what you need (Wi-Fi, PIN, or Update).',
          tip: 'Works across Samsung Galaxy, Redmi, Realme, Vivo, Oppo, OnePlus, and Google Pixel.',
        },
        {
          stepNumber: 2,
          code: '02',
          title: 'Toggle Wi-Fi and Mobile data under Network',
          description:
            'Tap Network & internet (or Connections on Samsung) to switch Wi-Fi on at home and Mobile data on outside.',
          tip: 'You can also swipe down from the top of the screen for quick Wi-Fi and Mobile data tiles.',
        },
        {
          stepNumber: 3,
          code: '03',
          title: 'Set Screen lock PIN under Security',
          description:
            'Open Security & privacy (or Lock screen on Samsung), choose Screen lock, and set a private 4-digit or 6-digit PIN.',
          tip: 'Avoid 1234 or 0000. Keep a written reminder safely at home.',
        },
        {
          stepNumber: 4,
          code: '04',
          title: 'Install System or Software update over Wi-Fi',
          description:
            'Open System → System update (or Software update on Samsung) and tap Download and install when connected to Wi-Fi.',
          tip: 'Official Android updates keep banking and UPI apps protected.',
        },
      ],
      ios: [
        {
          stepNumber: 1,
          code: '01',
          title: 'Open iPhone Settings and pull down to Search',
          description:
            'Tap the grey gear Settings icon on your iPhone. Swipe down gently in the middle of the screen to reveal the Search bar and type what you need.',
          tip: 'Typing Wi-Fi, Passcode, or Update jumps straight to the right iPhone screen.',
        },
        {
          stepNumber: 2,
          code: '02',
          title: 'Check Wi-Fi and Mobile Service',
          description:
            'Tap Wi-Fi near the top to connect at home, and tap Mobile Service (or Cellular) to turn mobile data on or off.',
          tip: 'A blue checkmark beside your home Wi-Fi name confirms you are connected.',
        },
        {
          stepNumber: 3,
          code: '03',
          title: 'Set a Passcode under Face ID & Passcode',
          description:
            'Scroll to Face ID & Passcode (or Touch ID & Passcode) and set a 6-digit or 4-digit Passcode to protect your phone.',
          tip: 'Never use 123456 or your birth date as your iPhone passcode.',
        },
        {
          stepNumber: 4,
          code: '04',
          title: 'Install updates under General → Software Update',
          description:
            'Tap General, then Software Update while connected to home Wi-Fi, and tap Update Now if an official Apple update appears.',
          tip: 'iPhone updates protect your device without deleting your photos or contacts.',
        },
      ],
    },
    speechText:
      'Lesson 5: Essential phone settings and security. Step 1: Open Settings, tap the search bar and type what you need—such as Wi-Fi, PIN, or Update. Step 2: Manage Wi-Fi at home and Mobile data when outside. Step 3: Set a strong 4-digit or 6-digit screen lock PIN or passcode, avoiding easy numbers like 1234 or 0000. Step 4: Install official software updates from Settings over home Wi-Fi. Safety rule: only install software updates from your official Settings menu, never from pop-up ads or message links.',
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
    iosMeta: {
      title: 'Using the App Store safely',
      shortTitle: 'App Store',
      taskInstruction:
        'Compare the two search results in App Store. Avoid the suspicious helper app and tap Get on the official DigiLocker app.',
    },
    steps: {
      common: [
        {
          stepNumber: 1,
          code: '01',
          title: 'Open your official app store and search by exact name',
          description:
            'Tap Play Store (Android) or App Store (iPhone), tap Search, and type the exact app name such as DigiLocker or WhatsApp.',
          tip: 'Stick to official apps recommended by family or your bank.',
        },
        {
          stepNumber: 2,
          code: '02',
          title: 'Check the developer name, rating, and downloads',
          description:
            'Look beneath the app title to confirm the real publisher (such as National eGovernance Division for DigiLocker) and strong star ratings.',
          tip: 'Lookalike scam apps often have spelling errors and low ratings.',
        },
        {
          stepNumber: 3,
          code: '03',
          title: 'Tap Install or Get and wait for Open',
          description:
            'Tap Install (Android) or Get (iPhone) once and wait calmly until the button changes to Open.',
          tip: 'Never install app files sent through WhatsApp or SMS links.',
        },
        {
          stepNumber: 4,
          code: '04',
          title: 'Refuse remote-control or fake cleaner apps',
          description:
            'Do not install AnyDesk, TeamViewer, QuickSupport, or urgent KYC helper apps if a caller asks on the phone.',
          tip: 'You can uninstall unused apps anytime directly from the store page.',
        },
      ],
      android: [
        {
          stepNumber: 1,
          code: '01',
          title: 'Open the Google Play Store and tap Search',
          description:
            'Tap the colourful triangle Play Store icon, tap the Search bar at the top, and type DigiLocker or WhatsApp.',
          tip: 'Wait for the results list rather than tapping the top Sponsored ad if unsure.',
        },
        {
          stepNumber: 2,
          code: '02',
          title: 'Verify the developer name below the title',
          description:
            'Check the small publisher line under the app name (such as National eGovernance Division) along with 4+ star rating and millions of downloads.',
          tip: 'Avoid lookalike apps from unknown developers with low ratings.',
        },
        {
          stepNumber: 3,
          code: '03',
          title: 'Tap Install and never use WhatsApp APK files',
          description:
            'Tap the green Install button once and wait until it turns into Open. Never install APK files received on WhatsApp or SMS.',
          tip: 'APK files bypass Play Store security checks.',
        },
        {
          stepNumber: 4,
          code: '04',
          title: 'Reject remote-screen apps requested by callers',
          description:
            'Never download AnyDesk, TeamViewer, or QuickSupport if an unknown caller claims they need it to fix your bank KYC.',
          tip: 'To remove an unwanted app, open its Play Store page and tap Uninstall.',
        },
      ],
      ios: [
        {
          stepNumber: 1,
          code: '01',
          title: 'Open the blue App Store and tap Search',
          description:
            'Tap the blue App Store icon (white "A" symbol) on your iPhone, then tap the magnifying glass Search tab at the bottom right.',
          tip: 'Type the exact app name into the search box and tap Search on the keyboard.',
        },
        {
          stepNumber: 2,
          code: '02',
          title: 'Verify the developer name and ratings',
          description:
            'Tap the app title to see the real developer name (such as National eGovernance Division for DigiLocker) and its star rating.',
          tip: 'Skip sponsored ads at the very top if the developer name does not match.',
        },
        {
          stepNumber: 3,
          code: '03',
          title: 'Tap Get and confirm with Face ID or passcode',
          description:
            'Tap the blue Get button, double-click the side button (or enter your Apple ID password) if asked, and wait for Open.',
          tip: 'Free official apps say Get; paid apps display a rupee price.',
        },
        {
          stepNumber: 4,
          code: '04',
          title: 'Refuse remote-control apps suggested by callers',
          description:
            'Never install AnyDesk, TeamViewer, or unknown support apps when asked over a phone call.',
          tip: 'To delete an app on iPhone, press and hold its icon and tap Remove App.',
        },
      ],
    },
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
    steps: {
      common: [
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
    },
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
    steps: {
      common: [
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
    },
    speechText:
      'Lesson 8: Adding Medical ID for lock-screen access. Step 1: Open Settings, Safety and emergency, and tap Medical information, or open Medical ID in the Health app on iPhone. Step 2: Enter your blood group, pre-existing conditions like diabetes or high blood pressure, allergies, and daily medicines. Step 3: Add a trusted family member as your emergency contact. Step 4: Turn on Show when locked and test it by tapping Emergency on the locked screen. Safety rule: turn on Show when locked so doctors or helpers can view your Medical ID without needing your screen PIN, while your bank apps stay private.',
  },
  {
    id: 'linkclicked',
    code: '09',
    title: 'I clicked a suspicious link, what now?',
    shortTitle: 'Clicked a link?',
    iconName: 'alert-triangle',
    duration: '4 min read',
    summary:
      'Calm, step-by-step recovery actions if you tapped a suspicious link, shared an OTP, or installed an unknown app.',
    ruleLead: 'Stay calm, report on 1930 quickly, and ',
    ruleUnderline: 'never pay anyone who offers to recover lost money',
    ruleTail: ' for a fee.',
    goldenRule:
      'Stay calm, report on 1930 quickly, and never pay anyone who offers to recover lost money for a fee.',
    simulatorMeta: {
      taskInstruction:
        'Choose what happened inside the "What did you do?" screen on the phone to practice the right recovery steps and see helpline 1930.',
    },
    steps: {
      common: [
        {
          stepNumber: 1,
          code: '01',
          title: 'Close the page and enter nothing more',
          description:
            'Do not type your phone number, PIN, OTP, or bank details. Close the browser tab or app immediately.',
          tip: 'Even if a countdown or warning pops up on the page, closing the tab stops it.',
        },
        {
          stepNumber: 2,
          code: '02',
          title: 'Call your bank immediately if details or OTP were shared',
          description:
            'If you shared card details, UPI PIN, or an OTP, call your bank official helpline right away to block your card or UPI.',
          tip: 'Use the official customer-care number printed on the back of your debit card or passbook.',
        },
        {
          stepNumber: 3,
          code: '03',
          title: 'Report on helpline 1930 or cybercrime.gov.in quickly',
          description:
            'Report financial fraud on India national cyber crime helpline 1930 or at cybercrime.gov.in as soon as possible.',
          tip: 'Reporting within the first hour gives banks the best chance to freeze stolen funds.',
        },
        {
          stepNumber: 4,
          code: '04',
          title: 'Uninstall unknown apps and change passwords from another device',
          description:
            'If the link downloaded and installed an app, uninstall it immediately and change banking or email passwords from a clean, separate phone.',
          tip: 'Restart your phone after uninstalling the unknown app.',
        },
        {
          stepNumber: 5,
          code: '05',
          title: 'Keep screenshots and tell a trusted family member',
          description:
            'Save screenshots of the message, link, caller number, and transaction ID, and inform a family member or trusted helper.',
          tip: 'Police and banks need the SMS text and UPI reference number to trace the fraud.',
        },
        {
          stepNumber: 6,
          code: '06',
          title: 'Never pay anyone offering recovery for a fee',
          description:
            'Scammers often message victims pretending they can recover lost money for a fee. Only trust your bank and official 1930 / cybercrime.gov.in channels.',
          tip: 'Government cyber helplines never charge a fee to file a complaint.',
        },
      ],
    },
    speechText:
      'Lesson 9: I clicked a suspicious link, what now? Step 1: Close the page immediately and enter nothing more. Step 2: If bank or UPI details or an OTP were shared, call your bank right away to block your card or UPI. Step 3: Report the fraud on national cyber crime helpline 1930 or at cybercrime.gov.in as quickly as possible. Step 4: If an app was installed from the link, uninstall it and change passwords from another device. Step 5: Keep screenshots, messages, and transaction details, and tell a trusted family member. Step 6: Never pay anyone who offers to recover lost money for a fee.',
  },
];

export function getLessons(lang = 'en', phoneType = 'unsure') {
  const loc = LESSONS_LOCALIZED[lang];

  return LESSONS.map((lesson) => {
    const tr = loc?.[lesson.id];
    const merged = {
      ...lesson,
      ...(tr || {}),
      simulatorMeta: {
        ...lesson.simulatorMeta,
        taskInstruction: tr?.taskInstruction || lesson.simulatorMeta.taskInstruction,
      },
      iosMeta: tr?.iosMeta || lesson.iosMeta,
    };

    const resolvedSteps = resolveLessonSteps(
      {
        common: lesson.steps.common.map((s, idx) => ({
          ...s,
          ...(tr?.steps?.common?.[idx] || {}),
        })),
        android: lesson.steps.android
          ? lesson.steps.android.map((s, idx) => ({
              ...s,
              ...(tr?.steps?.android?.[idx] || {}),
            }))
          : undefined,
        ios: lesson.steps.ios
          ? lesson.steps.ios.map((s, idx) => ({
              ...s,
              ...(tr?.steps?.ios?.[idx] || {}),
            }))
          : undefined,
      },
      phoneType
    );

    let title = merged.title;
    let shortTitle = merged.shortTitle;
    let taskInstruction = merged.simulatorMeta.taskInstruction;

    if (phoneType === 'ios' && merged.iosMeta) {
      title = merged.iosMeta.title || title;
      shortTitle = merged.iosMeta.shortTitle || shortTitle;
      taskInstruction = merged.iosMeta.taskInstruction || taskInstruction;
    }

    const hasPlatformVariant =
      (phoneType === 'ios' && Boolean(lesson.steps.ios)) ||
      (phoneType === 'android' && Boolean(lesson.steps.android));

    return {
      ...merged,
      title,
      shortTitle,
      simulatorMeta: {
        ...merged.simulatorMeta,
        taskInstruction,
      },
      steps: resolvedSteps,
      speechText: hasPlatformVariant
        ? buildSpeechText(title, resolvedSteps, merged.goldenRule)
        : merged.speechText,
    };
  });
}

export function getLessonMap(lang = 'en', phoneType = 'unsure') {
  return Object.fromEntries(getLessons(lang, phoneType).map((lesson) => [lesson.id, lesson]));
}

export const LESSON_MAP = Object.fromEntries(
  LESSONS.map((lesson) => [
    lesson.id,
    { ...lesson, steps: resolveLessonSteps(lesson.steps, 'unsure') },
  ])
);
