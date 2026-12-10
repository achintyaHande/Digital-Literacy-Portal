import React, { useEffect, useState } from 'react';
import Icon from './Icon';

const DIAL_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
const PAYEES = [
  { id: 'sharma', name: 'Sharma Medical Store', upiId: 'sharmamedical@upi', initials: 'SM' },
  { id: 'fresh', name: 'Fresh Mart Grocery', upiId: 'freshmart@upi', initials: 'FM' },
];
const BLOOD_GROUPS = ['O+', 'A+', 'B+', 'AB+'];
const CONDITION_CHIPS = ['Type 2 Diabetes', 'Hypertension', 'Asthma'];

const HOME_APPS = [
  { id: 'calling', code: '01', icon: 'phone', cls: 'call' },
  { id: 'messaging', code: '02', icon: 'message', cls: 'msg' },
  { id: 'upi', code: '03', icon: 'indian-rupee', cls: 'upi' },
  { id: 'fraud', code: '04', icon: 'shield', cls: 'fraud' },
  { id: 'settings', code: '05', icon: 'settings', cls: 'settings' },
  { id: 'playstore', code: '06', icon: 'download', cls: 'store' },
  { id: 'sos', code: '07', icon: 'bell-ring', cls: 'sos' },
  { id: 'medical', code: '08', icon: 'heart-pulse', cls: 'medical' },
  { id: 'linkclicked', code: '09', icon: 'alert-triangle', cls: 'fraud' },
];

export default function PhoneFrame({
  activeMode = 'home',
  onSelectMode,
  onCompleteTask,
  completedSimTasks = [],
  platform = 'unsure',
  t,
}) {
  const p = t.phone;
  const isIOS = platform === 'ios';

  // Calling state
  const [dialedNumber, setDialedNumber] = useState('');
  const [callingContact, setCallingContact] = useState('');
  const [isOnCall, setIsOnCall] = useState(false);
  const [speakerOn, setSpeakerOn] = useState(false);
  const [callSeconds, setCallSeconds] = useState(0);
  const [callNotice, setCallNotice] = useState('');

  // Messaging state
  const [sentMessages, setSentMessages] = useState([]);
  const [draftMsg, setDraftMsg] = useState('');
  const [msgNotice, setMsgNotice] = useState('');

  // UPI state
  const [upiStep, setUpiStep] = useState(1);
  const [selectedPayee, setSelectedPayee] = useState(PAYEES[0]);
  const [upiAmount, setUpiAmount] = useState('150');
  const [upiPin, setUpiPin] = useState('');
  const [upiError, setUpiError] = useState('');

  // Fraud simulator state
  const [fraudChoice, setFraudChoice] = useState(null);

  // After-click recovery simulator state
  const [linkScenarioId, setLinkScenarioId] = useState(null);

  // Settings simulator state
  const [settingsSearch, setSettingsSearch] = useState('');
  const [wifiOn, setWifiOn] = useState(true);
  const [mobileDataOn, setMobileDataOn] = useState(true);
  const [lockPinDraft, setLockPinDraft] = useState('');
  const [lockPinActive, setLockPinActive] = useState(false);
  const [settingsNotice, setSettingsNotice] = useState('');
  const [settingsWarn, setSettingsWarn] = useState('');
  const [softwareUpdated, setSoftwareUpdated] = useState(false);

  // Play Store simulator state
  const [storeQuery, setStoreQuery] = useState('');
  const [officialInstalled, setOfficialInstalled] = useState(false);
  const [storeNotice, setStoreNotice] = useState(null); // { type: 'safe' | 'warn', text: string }

  // Emergency SOS simulator state
  const [sosPresses, setSosPresses] = useState(0);
  const [sosState, setSosState] = useState('idle'); // 'idle' | 'countdown' | 'cancelled' | 'sent'
  const [sosCountdown, setSosCountdown] = useState(5);

  // Medical ID simulator state
  const [medTab, setMedTab] = useState('edit'); // 'edit' | 'lock'
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [condition, setCondition] = useState('Type 2 Diabetes');
  const [allergies, setAllergies] = useState('Penicillin');
  const [showOnLock, setShowOnLock] = useState(false);
  const [lockEmergencyOpen, setLockEmergencyOpen] = useState(false);

  useEffect(() => {
    if (!isOnCall) return undefined;
    const timer = setInterval(() => {
      setCallSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isOnCall]);

  useEffect(() => {
    if (sosState !== 'countdown') return undefined;
    if (sosCountdown <= 0) {
      setSosState('sent');
      onCompleteTask?.('sos');
      return undefined;
    }
    const timer = setTimeout(() => {
      setSosCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [sosState, sosCountdown, onCompleteTask]);

  useEffect(() => {
    setCallNotice('');
    setMsgNotice('');
    setUpiError('');
    setSettingsNotice('');
    setSettingsWarn('');
  }, [activeMode]);

  const formatDuration = (secs) => {
    const m = String(Math.floor(secs / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const formatPhoneDigits = (digits) => {
    if (!digits) return '—';
    if (digits.length <= 5) return digits;
    return `${digits.slice(0, 5)} ${digits.slice(5)}`;
  };

  // Calling Handlers
  const handleDialDigit = (digit) => {
    setCallNotice('');
    if (dialedNumber.length < 12) {
      setDialedNumber((prev) => prev + digit);
      setCallingContact('');
    }
  };

  const handleBackspace = () => {
    setDialedNumber((prev) => prev.slice(0, -1));
    setCallingContact('');
  };

  const handleSelectQuickContact = () => {
    setDialedNumber('9876543210');
    setCallingContact(p.anita);
    setCallNotice('');
  };

  const handleStartCall = () => {
    if (!dialedNumber.trim()) {
      setCallNotice(p.dialFirst);
      return;
    }
    setIsOnCall(true);
    setCallSeconds(0);
    setCallNotice('');
    onCompleteTask?.('calling');
  };

  const handleEndCall = () => {
    setIsOnCall(false);
    setSpeakerOn(false);
    setCallSeconds(0);
    setCallNotice(p.callEnded);
  };

  // Messaging Handlers
  const handleSendMessage = (textToSend) => {
    const clean = (textToSend ?? draftMsg).trim();
    if (!clean) {
      setMsgNotice(p.msgEmptyNotice);
      return;
    }
    setSentMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'me', text: clean, time: '10:30' },
    ]);
    setDraftMsg('');
    setMsgNotice(p.msgSentNotice);
    onCompleteTask?.('messaging');
  };

  // UPI Handlers
  const handleContinueToPin = () => {
    const numeric = Number(upiAmount);
    if (!numeric || numeric <= 0) {
      setUpiError(p.amountInvalid);
      return;
    }
    setUpiError('');
    setUpiPin('');
    setUpiStep(2);
  };

  const handlePinKey = (digit) => {
    setUpiError('');
    if (upiPin.length < 4) {
      setUpiPin((prev) => prev + digit);
    }
  };

  const handleConfirmPayment = () => {
    if (upiPin !== '1234') {
      setUpiError(p.pinInvalid);
      return;
    }
    setUpiError('');
    setUpiStep(3);
    onCompleteTask?.('upi');
  };

  const handleResetUpi = () => {
    setUpiStep(1);
    setUpiPin('');
    setUpiError('');
  };

  // Fraud Handlers
  const handleFraudDecision = (choice) => {
    setFraudChoice(choice);
    if (choice === 'safe') {
      onCompleteTask?.('fraud');
    }
  };

  // Settings Handlers
  const handleSaveScreenPin = (e) => {
    e.preventDefault();
    setSettingsNotice('');
    setSettingsWarn('');
    if (!/^\d{4}$/.test(lockPinDraft)) {
      setSettingsWarn(p.pinLengthWarn);
      return;
    }
    if (lockPinDraft === '1234' || lockPinDraft === '0000') {
      setSettingsWarn(p.pinWeakWarn);
      return;
    }
    setLockPinActive(true);
    setLockPinDraft('');
    setSettingsNotice(p.pinSavedNotice);
    onCompleteTask?.('settings');
  };

  const handleInstallUpdate = () => {
    setSoftwareUpdated(true);
    setSettingsWarn('');
    setSettingsNotice(p.updateDone);
    onCompleteTask?.('settings');
  };

  // SOS Handlers
  const handlePowerPress = () => {
    if (sosState !== 'idle') return;
    const next = sosPresses + 1;
    setSosPresses(next);
    if (next >= 3) {
      setSosCountdown(5);
      setSosState('countdown');
    }
  };

  const handleResetSos = () => {
    setSosPresses(0);
    setSosCountdown(5);
    setSosState('idle');
  };

  const handleBack = () => {
    if (activeMode === 'calling' && isOnCall) {
      handleEndCall();
      return;
    }
    if (activeMode === 'upi' && upiStep > 1) {
      setUpiStep(1);
      setUpiPin('');
      setUpiError('');
      return;
    }
    if (activeMode === 'medical' && medTab === 'lock') {
      setMedTab('edit');
      setLockEmergencyOpen(false);
      return;
    }
    onSelectMode?.('home');
  };

  const messagesList = [
    { id: 1, sender: 'them', text: p.initialMsg, time: '10:24' },
    ...sentMessages,
  ];

  const screenTitle =
    activeMode === 'playstore' && isIOS
      ? p.appStoreTitle
      : p.titles[activeMode] || p.titles.home;

  // Settings live search matching (supports English + localized labels)
  const sq = settingsSearch.trim().toLowerCase();
  const showWifiSetting =
    !sq || 'wi-fi wifi network internet connections'.includes(sq) || sq.includes('wi');
  const showMobileSetting =
    !sq ||
    'mobile data service cellular sim network'.includes(sq) ||
    p.mobileDataLabel.toLowerCase().includes(sq);
  const showPinSetting =
    !sq ||
    'pin lock passcode password face id security'.includes(sq) ||
    p.screenLockTitle.toLowerCase().includes(sq);
  const showUpdateSetting =
    !sq ||
    'software update system general version'.includes(sq) ||
    p.updateTitle.toLowerCase().includes(sq);
  const hasAnySettingsMatch =
    showWifiSetting || showMobileSetting || showPinSetting || showUpdateSetting;

  return (
    <div
      className={`phone-bezel ${isIOS ? 'phone-bezel--ios' : 'phone-bezel--android'}`}
      aria-label={p.titles.home}
    >
      <div className="phone-speaker-notch" aria-hidden="true">
        {isIOS ? (
          <span className="phone-island" />
        ) : (
          <>
            <span className="phone-camera" />
            <span className="phone-earpiece" />
          </>
        )}
      </div>

      <div className="phone-screen">
        <div className="phone-statusbar mono">
          <span>10:30</span>
          <span>5G · 92%</span>
        </div>

        <div className="phone-app-header">
          <span className="phone-app-header__title">{screenTitle}</span>
          {activeMode !== 'home' && completedSimTasks.includes(activeMode) && (
            <span className="phone-done-tag">
              <Icon name="check" size={14} />
              <span>{p.practiced}</span>
            </span>
          )}
        </div>

        <div className="phone-viewport">
          {activeMode === 'home' && (
            <div className="phone-home-grid">
              {!isIOS && (
                <button
                  type="button"
                  className="phone-android-search"
                  onClick={() => onSelectMode('settings')}
                >
                  <Icon name="settings" size={15} />
                  <span>{p.androidSearchHint}</span>
                </button>
              )}
              <p className="phone-helper-text">{p.tapApp}</p>
              <div className="phone-app-tiles">
                {HOME_APPS.map((app) => {
                  const isDone = completedSimTasks.includes(app.id);
                  const tileTitle =
                    app.id === 'playstore' && isIOS ? p.appStoreTitle : p.titles[app.id];
                  return (
                    <button
                      key={app.id}
                      type="button"
                      className={`phone-tile ${isIOS ? 'phone-tile--ios' : ''}`}
                      onClick={() => onSelectMode(app.id)}
                    >
                      <span className={`phone-tile__icon phone-tile__icon--${app.cls}`}>
                        <Icon name={app.icon} size={18} />
                      </span>
                      <span className="phone-tile__name">{tileTitle}</span>
                      <span className="phone-tile__status mono">
                        {isDone ? p.done : app.code}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeMode === 'calling' && !isOnCall && (
            <div className="phone-dialer">
              <button
                type="button"
                className="phone-contact-chip"
                onClick={handleSelectQuickContact}
              >
                <span className="phone-avatar-sm">A</span>
                <span>{p.anita}</span>
                <span className="mono phone-chip-num">98765 43210</span>
              </button>

              <div className="phone-dial-display" aria-live="polite">
                <div className="phone-dial-display__name">
                  {callingContact || p.enterNumber}
                </div>
                <div className="phone-dial-display__digits mono">
                  {formatPhoneDigits(dialedNumber)}
                </div>
              </div>

              {callNotice && (
                <div className="phone-inline-notice" role="status">
                  {callNotice}
                </div>
              )}

              <div className="phone-keypad">
                {DIAL_KEYS.map((key) => (
                  <button
                    key={key}
                    type="button"
                    className="phone-key mono"
                    onClick={() => handleDialDigit(key)}
                  >
                    {key}
                  </button>
                ))}
              </div>

              <div className="phone-dial-actions">
                <button
                  type="button"
                  className="phone-action-btn phone-action-btn--neutral"
                  onClick={handleBackspace}
                  aria-label={p.erase}
                >
                  <Icon name="delete" size={16} />
                  <span>{p.erase}</span>
                </button>
                <button
                  type="button"
                  className="phone-action-btn phone-action-btn--call"
                  onClick={handleStartCall}
                >
                  <Icon name="phone" size={16} />
                  <span>{p.call}</span>
                </button>
              </div>
            </div>
          )}

          {activeMode === 'calling' && isOnCall && (
            <div className="phone-active-call">
              <div className="phone-call-avatar" aria-hidden="true">
                {callingContact ? callingContact.charAt(0) : <Icon name="user" size={24} />}
              </div>
              <div className="phone-call-name">
                {callingContact || formatPhoneDigits(dialedNumber)}
              </div>
              <div className="phone-call-status mono">
                {p.connected} · {formatDuration(callSeconds)}
              </div>
              <p className="phone-call-hint">{p.speakerHint}</p>

              <div className="phone-call-controls">
                <button
                  type="button"
                  className={`phone-call-toggle ${speakerOn ? 'is-on' : ''}`}
                  onClick={() => setSpeakerOn((prev) => !prev)}
                  aria-pressed={speakerOn}
                >
                  <Icon name="volume" size={16} />
                  <span>{speakerOn ? p.speakerOn : p.speakerOff}</span>
                </button>

                <button
                  type="button"
                  className="phone-action-btn phone-action-btn--end"
                  onClick={handleEndCall}
                >
                  <Icon name="phone-off" size={16} />
                  <span>{p.endCall}</span>
                </button>
              </div>
            </div>
          )}

          {activeMode === 'messaging' && (
            <div className="phone-chat">
              <div className="phone-chat-contact">
                <span className="phone-avatar-sm">R</span>
                <div>
                  <div className="phone-chat-name">{p.rohan}</div>
                  <div className="phone-chat-status">{p.active}</div>
                </div>
              </div>

              <div className="phone-chat-list" aria-live="polite">
                {messagesList.map((msg) => (
                  <div
                    key={msg.id}
                    className={`phone-bubble phone-bubble--${msg.sender}`}
                  >
                    <div>{msg.text}</div>
                    <span className="phone-bubble__time mono">{msg.time}</span>
                  </div>
                ))}
              </div>

              {msgNotice && (
                <div className="phone-inline-notice" role="status">
                  {msgNotice}
                </div>
              )}

              <div className="phone-quick-replies">
                <span className="phone-quick-label">{p.quickRepliesLabel}</span>
                {p.quickReplies.map((reply) => (
                  <button
                    key={reply}
                    type="button"
                    className="phone-reply-chip"
                    onClick={() => handleSendMessage(reply)}
                  >
                    {reply}
                  </button>
                ))}
              </div>

              <form
                className="phone-chat-composer"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
              >
                <label htmlFor="sim-chat-input" className="sr-only">
                  {p.writeMessage}
                </label>
                <input
                  id="sim-chat-input"
                  type="text"
                  className="phone-chat-input"
                  value={draftMsg}
                  onChange={(e) => setDraftMsg(e.target.value)}
                  placeholder={p.writeMessage}
                />
                <button type="submit" className="phone-send-btn" aria-label="Send">
                  <Icon name="send" size={16} />
                </button>
              </form>
            </div>
          )}

          {activeMode === 'upi' && (
            <div className="phone-upi">
              {upiStep === 1 && (
                <div className="phone-upi-step">
                  <p className="phone-helper-text">{p.upiStep1}</p>
                  <div className="phone-payee-list">
                    {PAYEES.map((payee) => (
                      <button
                        key={payee.id}
                        type="button"
                        className={`phone-payee-btn ${
                          selectedPayee.id === payee.id ? 'is-selected' : ''
                        }`}
                        onClick={() => setSelectedPayee(payee)}
                      >
                        <span className="phone-avatar-sm">{payee.initials}</span>
                        <span className="phone-payee-meta">
                          <span className="phone-payee-name">{payee.name}</span>
                          <span className="phone-payee-id mono">{payee.upiId}</span>
                        </span>
                      </button>
                    ))}
                  </div>

                  <label htmlFor="sim-upi-amount" className="phone-input-label">
                    {p.amountLabel}
                  </label>
                  <input
                    id="sim-upi-amount"
                    type="number"
                    min="1"
                    className="phone-amount-input mono"
                    value={upiAmount}
                    onChange={(e) => setUpiAmount(e.target.value)}
                  />

                  {upiError && (
                    <div className="phone-inline-error" role="alert">
                      {upiError}
                    </div>
                  )}

                  <button
                    type="button"
                    className="phone-action-btn phone-action-btn--call"
                    onClick={handleContinueToPin}
                  >
                    <span>{p.proceedToPay}</span>
                    <span className="mono">₹{upiAmount || '0'}</span>
                  </button>
                </div>
              )}

              {upiStep === 2 && (
                <div className="phone-upi-step">
                  <div className="phone-upi-warning">
                    <strong>{p.safetyCheck}:</strong>{' '}
                    <span className="mono">₹{upiAmount}</span> → {selectedPayee.name}.{' '}
                    {p.upiSendingNote}
                  </div>

                  <div className="phone-pin-display" aria-live="polite">
                    <span className="phone-pin-label">{p.enterDemoPin}</span>
                    <div className="phone-pin-dots">
                      {[0, 1, 2, 3].map((idx) => (
                        <span key={idx} className="phone-pin-box mono">
                          {upiPin[idx] ? '•' : ''}
                        </span>
                      ))}
                    </div>
                  </div>

                  {upiError && (
                    <div className="phone-inline-error" role="alert">
                      {upiError}
                    </div>
                  )}

                  <div className="phone-keypad phone-keypad--compact">
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9', p.clear, '0', 'Erase'].map(
                      (k) => (
                        <button
                          key={k}
                          type="button"
                          className="phone-key mono"
                          onClick={() => {
                            if (k === p.clear) {
                              setUpiPin('');
                              setUpiError('');
                            } else if (k === 'Erase') {
                              setUpiPin((prev) => prev.slice(0, -1));
                            } else {
                              handlePinKey(k);
                            }
                          }}
                        >
                          {k === 'Erase' ? <Icon name="delete" size={16} /> : k}
                        </button>
                      )
                    )}
                  </div>

                  <button
                    type="button"
                    className="phone-action-btn phone-action-btn--call"
                    onClick={handleConfirmPayment}
                  >
                    <Icon name="check" size={16} />
                    <span>{p.confirmPayment}</span>
                  </button>
                </div>
              )}

              {upiStep === 3 && (
                <div className="phone-upi-success">
                  <div className="phone-success-circle" aria-hidden="true">
                    <Icon name="check" size={28} />
                  </div>
                  <div className="phone-receipt-amount mono">₹{upiAmount}</div>
                  <h3 className="phone-receipt-title">{p.paymentConfirmed}</h3>
                  <p className="phone-receipt-payee">
                    {p.paidTo} {selectedPayee.name}
                  </p>
                  <p className="phone-receipt-note">{p.noRealMoney}</p>
                  <button
                    type="button"
                    className="phone-action-btn phone-action-btn--neutral"
                    onClick={handleResetUpi}
                  >
                    {p.practiceAnother}
                  </button>
                </div>
              )}
            </div>
          )}

          {activeMode === 'fraud' && (
            <div className="phone-fraud">
              <div className="phone-scam-alert">
                <div className="phone-scam-alert__badge">
                  <Icon name="alert-triangle" size={15} />
                  <span>{p.suspiciousMessage}</span>
                </div>
                <p className="phone-scam-alert__sender mono">{p.fromUnknown}</p>
                <p className="phone-scam-alert__body">
                  {p.scamBodyPrefix} <span className="mono">482910</span> {p.scamBodySuffix}
                </p>
              </div>

              {fraudChoice !== 'safe' && (
                <div className="phone-fraud-actions">
                  <p className="phone-helper-text">{p.chooseResponse}</p>
                  <button
                    type="button"
                    className="phone-action-btn phone-action-btn--unsafe"
                    onClick={() => handleFraudDecision('unsafe')}
                  >
                    {p.shareOtp}
                  </button>
                  <button
                    type="button"
                    className="phone-action-btn phone-action-btn--safe"
                    onClick={() => handleFraudDecision('safe')}
                  >
                    <Icon name="shield" size={16} />
                    <span>{p.blockScammer}</span>
                  </button>
                </div>
              )}

              {fraudChoice === 'unsafe' && (
                <div className="phone-fraud-feedback phone-fraud-feedback--warn" role="alert">
                  {p.scamWarn}
                </div>
              )}

              {fraudChoice === 'safe' && (
                <div className="phone-fraud-feedback phone-fraud-feedback--good" role="status">
                  <div className="phone-success-circle" aria-hidden="true">
                    <Icon name="shield" size={24} />
                  </div>
                  <h3 className="phone-receipt-title">{p.savingsProtected}</h3>
                  <p className="phone-receipt-note">{p.scamSafeNote}</p>
                  <button
                    type="button"
                    className="phone-action-btn phone-action-btn--neutral"
                    onClick={() => setFraudChoice(null)}
                  >
                    {p.practiceAgain}
                  </button>
                </div>
              )}
            </div>
          )}

          {activeMode === 'settings' && (
            <div className={`phone-settings ${isIOS ? 'phone-settings--ios' : ''}`}>
              <div className="phone-settings-search">
                {isIOS && (
                  <div className="phone-settings-search__hint">{p.iosSearchSwipeHint}</div>
                )}
                <label htmlFor="sim-settings-search" className="sr-only">
                  {p.settingsSearchPlaceholder}
                </label>
                <input
                  id="sim-settings-search"
                  type="text"
                  className="phone-chat-input"
                  value={settingsSearch}
                  onChange={(e) => setSettingsSearch(e.target.value)}
                  placeholder={p.settingsSearchPlaceholder}
                />
                <div className="phone-blood-chips">
                  {['Wi-Fi', 'PIN', 'Update'].map((word) => (
                    <button
                      key={word}
                      type="button"
                      className={`phone-blood-chip mono ${
                        settingsSearch.toLowerCase() === word.toLowerCase() ? 'is-active' : ''
                      }`}
                      onClick={() =>
                        setSettingsSearch((prev) =>
                          prev.toLowerCase() === word.toLowerCase() ? '' : word
                        )
                      }
                    >
                      {word}
                    </button>
                  ))}
                </div>
                <div className="phone-settings-sub">{p.settingsSearchHint}</div>
              </div>

              {!hasAnySettingsMatch && (
                <div className="phone-inline-notice" role="status">
                  {p.noSettingsMatch}
                </div>
              )}

              {(showWifiSetting || showMobileSetting) && (
                <div className="phone-settings-group">
                  {showWifiSetting && (
                    <div className="phone-settings-row">
                      <div className="phone-settings-info">
                        <Icon name="wifi" size={16} />
                        <div>
                          <div className="phone-settings-title">{p.wifiLabel}</div>
                          <div className="phone-settings-sub mono">{p.wifiName}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        className={`phone-switch ${wifiOn ? 'is-on' : ''}`}
                        onClick={() => setWifiOn((v) => !v)}
                        aria-pressed={wifiOn}
                      >
                        {wifiOn ? p.on : p.off}
                      </button>
                    </div>
                  )}

                  {showMobileSetting && (
                    <div className="phone-settings-row">
                      <div className="phone-settings-info">
                        <Icon name="signal" size={16} />
                        <div>
                          <div className="phone-settings-title">
                            {isIOS ? p.iosMobileService : p.mobileDataLabel}
                          </div>
                          <div className="phone-settings-sub mono">{p.mobileDataName}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        className={`phone-switch ${mobileDataOn ? 'is-on' : ''}`}
                        onClick={() => setMobileDataOn((v) => !v)}
                        aria-pressed={mobileDataOn}
                      >
                        {mobileDataOn ? p.on : p.off}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {showPinSetting && (
                <form className="phone-settings-box" onSubmit={handleSaveScreenPin}>
                  <div className="phone-settings-box__head">
                    <Icon name="key" size={15} />
                    <span>{isIOS ? p.iosPasscodeTitle : p.screenLockTitle}</span>
                    <span className={`phone-settings-state ${lockPinActive ? 'is-ok' : ''}`}>
                      {lockPinActive ? p.screenLockSet : p.screenLockUnset}
                    </span>
                  </div>
                  <div className="phone-settings-pin-row">
                    <label htmlFor="sim-settings-pin" className="sr-only">
                      {isIOS ? p.iosPasscodeTitle : p.screenLockTitle}
                    </label>
                    <input
                      id="sim-settings-pin"
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      className="phone-chat-input mono"
                      value={lockPinDraft}
                      onChange={(e) => setLockPinDraft(e.target.value.replace(/\D/g, ''))}
                      placeholder={p.pinPlaceholder}
                    />
                    <button type="submit" className="phone-action-btn phone-action-btn--call">
                      {p.savePin}
                    </button>
                  </div>
                </form>
              )}

              {showUpdateSetting && (
                <div className="phone-settings-box">
                  <div className="phone-settings-box__head">
                    <Icon name="refresh" size={15} />
                    <span>{isIOS ? p.iosUpdateTitle : p.updateTitle}</span>
                  </div>
                  <div className="phone-settings-sub">
                    {softwareUpdated ? p.updateDone : p.updateAvailable}
                  </div>
                  {!softwareUpdated && (
                    <button
                      type="button"
                      className="phone-action-btn phone-action-btn--neutral"
                      onClick={handleInstallUpdate}
                    >
                      {p.installUpdate}
                    </button>
                  )}
                </div>
              )}

              {settingsWarn && (
                <div className="phone-inline-error" role="alert">
                  {settingsWarn}
                </div>
              )}
              {settingsNotice && (
                <div className="phone-inline-notice" role="status">
                  {settingsNotice}
                </div>
              )}
            </div>
          )}

          {activeMode === 'playstore' && (
            <div className="phone-store">
              <div className="phone-store-search">
                <label htmlFor="sim-store-search" className="sr-only">
                  {p.searchPlaceholder}
                </label>
                <input
                  id="sim-store-search"
                  type="text"
                  className="phone-chat-input"
                  value={storeQuery}
                  onChange={(e) => setStoreQuery(e.target.value)}
                  placeholder={p.searchPlaceholder}
                />
                <button
                  type="button"
                  className="phone-reply-chip"
                  onClick={() => setStoreQuery('DigiLocker')}
                >
                  {p.quickSearchLabel}
                </button>
              </div>

              {/* Official App Card */}
              <div className="phone-store-card is-official">
                <div className="phone-store-card__top">
                  <div className="phone-avatar-sm">DL</div>
                  <div className="phone-store-meta">
                    <div className="phone-store-name">DigiLocker</div>
                    <div className="phone-store-dev">National eGovernance Division, Govt. of India</div>
                    <div className="phone-store-stats mono">4.6 ★ · 100M+ · {p.verifiedBadge}</div>
                  </div>
                </div>
                <button
                  type="button"
                  className="phone-action-btn phone-action-btn--call"
                  onClick={() => {
                    setOfficialInstalled(true);
                    setStoreNotice({ type: 'safe', text: p.playStoreSafeNotice });
                    onCompleteTask?.('playstore');
                  }}
                >
                  <Icon name={officialInstalled ? 'check' : 'download'} size={15} />
                  <span>
                    {officialInstalled ? p.installedOpen : isIOS ? p.getBtn : p.install}
                  </span>
                </button>
              </div>

              {/* Suspicious Lookalike App Card */}
              <div className="phone-store-card is-suspect">
                <div className="phone-store-card__top">
                  <div className="phone-avatar-sm phone-avatar-sm--warn">FK</div>
                  <div className="phone-store-meta">
                    <div className="phone-store-name">Fast KYC Helper 2026</div>
                    <div className="phone-store-dev">Unknown Developer</div>
                    <div className="phone-store-stats mono">2.1 ★ · 1K · {p.suspiciousBadge}</div>
                  </div>
                </div>
                <button
                  type="button"
                  className="phone-action-btn phone-action-btn--unsafe"
                  onClick={() => {
                    setStoreNotice({ type: 'warn', text: p.playStoreWarnNotice });
                  }}
                >
                  {isIOS ? p.getBtn : p.install}
                </button>
              </div>

              {storeNotice && (
                <div
                  className={
                    storeNotice.type === 'safe'
                      ? 'phone-fraud-feedback phone-fraud-feedback--good'
                      : 'phone-fraud-feedback phone-fraud-feedback--warn'
                  }
                  role="status"
                >
                  {storeNotice.text}
                </div>
              )}
            </div>
          )}

          {activeMode === 'sos' && (
            <div className="phone-sos">
              <div className="phone-sos-numbers">
                <div className="phone-sos-numbers__title">{p.sosBannerTitle}</div>
                <div className="phone-sos-pills mono">
                  <span>112 SOS</span>
                  <span>108 Ambulance</span>
                  <span>100 Police</span>
                </div>
              </div>

              {sosState === 'idle' && (
                <div className="phone-sos-practice">
                  <p className="phone-helper-text">{p.sosTapInstruction}</p>
                  <div className="phone-sos-counter mono">
                    {p.pressCountLabel}: {sosPresses} / 3
                  </div>
                  <button
                    type="button"
                    className="phone-action-btn phone-action-btn--unsafe phone-sos-power-btn"
                    onClick={handlePowerPress}
                  >
                    <Icon name="bell-ring" size={16} />
                    <span>{p.powerBtnLabel}</span>
                  </button>
                </div>
              )}

              {sosState === 'countdown' && (
                <div className="phone-sos-countdown" role="alert">
                  <div className="phone-sos-timer mono">{sosCountdown}s</div>
                  <p className="phone-sos-countdown__text">
                    {p.sosCountdownPrefix} <span className="mono">{sosCountdown}s</span>
                  </p>
                  <button
                    type="button"
                    className="phone-action-btn phone-action-btn--neutral"
                    onClick={() => setSosState('cancelled')}
                  >
                    {p.cancelSos}
                  </button>
                  <button
                    type="button"
                    className="phone-action-btn phone-action-btn--unsafe"
                    onClick={() => {
                      setSosState('sent');
                      onCompleteTask?.('sos');
                    }}
                  >
                    {p.sendSosNow}
                  </button>
                </div>
              )}

              {sosState === 'cancelled' && (
                <div className="phone-fraud-feedback phone-fraud-feedback--warn" role="status">
                  <div>{p.sosCancelled}</div>
                  <button
                    type="button"
                    className="phone-action-btn phone-action-btn--neutral"
                    onClick={handleResetSos}
                  >
                    {p.practiceAgain}
                  </button>
                </div>
              )}

              {sosState === 'sent' && (
                <div className="phone-fraud-feedback phone-fraud-feedback--good" role="status">
                  <div className="phone-success-circle" aria-hidden="true">
                    <Icon name="check" size={24} />
                  </div>
                  <h3 className="phone-receipt-title">{p.sosSentTitle}</h3>
                  <p className="phone-receipt-note">{p.sosSentDesc}</p>
                  <button
                    type="button"
                    className="phone-action-btn phone-action-btn--neutral"
                    onClick={handleResetSos}
                  >
                    {p.practiceAgain}
                  </button>
                </div>
              )}
            </div>
          )}

          {activeMode === 'medical' && (
            <div className="phone-medical">
              <div className="phone-med-tabs">
                <button
                  type="button"
                  className={`phone-med-tab ${medTab === 'edit' ? 'is-active' : ''}`}
                  onClick={() => {
                    setMedTab('edit');
                    setLockEmergencyOpen(false);
                  }}
                >
                  {p.editTab}
                </button>
                <button
                  type="button"
                  className={`phone-med-tab ${medTab === 'lock' ? 'is-active' : ''}`}
                  onClick={() => {
                    setMedTab('lock');
                    setLockEmergencyOpen(false);
                  }}
                >
                  {p.lockScreenTab}
                </button>
              </div>

              {medTab === 'edit' ? (
                <div className="phone-med-form">
                  <div className="phone-med-field">
                    <span className="phone-input-label">{p.bloodGroupLabel}</span>
                    <div className="phone-blood-chips">
                      {BLOOD_GROUPS.map((bg) => (
                        <button
                          key={bg}
                          type="button"
                          className={`phone-blood-chip mono ${bloodGroup === bg ? 'is-active' : ''}`}
                          onClick={() => setBloodGroup(bg)}
                        >
                          {bg}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="phone-med-field">
                    <label htmlFor="sim-med-condition" className="phone-input-label">
                      {p.conditionLabel}
                    </label>
                    <input
                      id="sim-med-condition"
                      type="text"
                      className="phone-chat-input"
                      value={condition}
                      onChange={(e) => setCondition(e.target.value)}
                      placeholder={p.conditionPlaceholder}
                    />
                    <div className="phone-blood-chips">
                      {CONDITION_CHIPS.map((c) => (
                        <button
                          key={c}
                          type="button"
                          className="phone-reply-chip"
                          onClick={() => setCondition(c)}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="phone-med-field">
                    <label htmlFor="sim-med-allergy" className="phone-input-label">
                      {p.allergyLabel}
                    </label>
                    <input
                      id="sim-med-allergy"
                      type="text"
                      className="phone-chat-input"
                      value={allergies}
                      onChange={(e) => setAllergies(e.target.value)}
                      placeholder={p.allergyPlaceholder}
                    />
                  </div>

                  <div className="phone-settings-row">
                    <span className="phone-med-toggle-label">{p.showOnLockLabel}</span>
                    <button
                      type="button"
                      className={`phone-switch ${showOnLock ? 'is-on' : ''}`}
                      onClick={() => setShowOnLock((v) => !v)}
                      aria-pressed={showOnLock}
                    >
                      {showOnLock ? p.on : p.off}
                    </button>
                  </div>

                  <button
                    type="button"
                    className="phone-action-btn phone-action-btn--call"
                    onClick={() => {
                      setMedTab('lock');
                      setLockEmergencyOpen(false);
                    }}
                  >
                    {p.saveAndTestLock}
                  </button>
                </div>
              ) : (
                <div className="phone-lockscreen">
                  {!lockEmergencyOpen ? (
                    <div className="phone-lockscreen__locked">
                      <div className="phone-lockscreen__time mono">10:30</div>
                      <div className="phone-lockscreen__badge">
                        <Icon name="lock" size={16} />
                        <span>{p.lockScreenTitle}</span>
                      </div>
                      <p className="phone-lockscreen__sub">{p.lockScreenSub}</p>
                      <button
                        type="button"
                        className="phone-action-btn phone-action-btn--unsafe"
                        onClick={() => {
                          setLockEmergencyOpen(true);
                          if (showOnLock) {
                            onCompleteTask?.('medical');
                          }
                        }}
                      >
                        <Icon name="heart-pulse" size={16} />
                        <span>{p.emergencyBtn}</span>
                      </button>
                    </div>
                  ) : showOnLock ? (
                    <div className="phone-med-card" role="status">
                      <div className="phone-med-card__header">
                        <Icon name="heart-pulse" size={16} />
                        <span>{p.medicalIdHeader}</span>
                      </div>
                      <div className="phone-med-card__rows">
                        <div>
                          <span className="phone-med-card__k">{p.bloodGroupLabel}</span>
                          <strong className="mono">{bloodGroup}</strong>
                        </div>
                        <div>
                          <span className="phone-med-card__k">{p.conditionLabel}</span>
                          <strong>{condition || '—'}</strong>
                        </div>
                        <div>
                          <span className="phone-med-card__k">{p.allergyLabel}</span>
                          <strong>{allergies || '—'}</strong>
                        </div>
                        <div>
                          <span className="phone-med-card__k">{p.emergencyContactLabel}</span>
                          <strong className="mono">{p.anita} · 98765 43210</strong>
                        </div>
                      </div>
                      <div className="phone-med-card__note">{p.accessibleNotice}</div>
                      <button
                        type="button"
                        className="phone-action-btn phone-action-btn--neutral"
                        onClick={() => setLockEmergencyOpen(false)}
                      >
                        {p.backToLock}
                      </button>
                    </div>
                  ) : (
                    <div className="phone-fraud-feedback phone-fraud-feedback--warn" role="alert">
                      <div>{p.lockedHiddenWarning}</div>
                      <button
                        type="button"
                        className="phone-action-btn phone-action-btn--neutral"
                        onClick={() => {
                          setMedTab('edit');
                          setLockEmergencyOpen(false);
                        }}
                      >
                        {p.editTab}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeMode === 'linkclicked' && (
            <div className="phone-recovery">
              {!linkScenarioId ? (
                <div className="phone-recovery-choices">
                  <p className="phone-helper-text">{p.whatDidYouDo}</p>
                  {p.linkScenarios.map((scenario) => (
                    <button
                      key={scenario.id}
                      type="button"
                      className="phone-recovery-btn"
                      onClick={() => {
                        setLinkScenarioId(scenario.id);
                        onCompleteTask?.('linkclicked');
                      }}
                    >
                      <Icon name="alert-triangle" size={16} />
                      <span>{scenario.label}</span>
                    </button>
                  ))}
                </div>
              ) : (
                (() => {
                  const chosen =
                    p.linkScenarios.find((s) => s.id === linkScenarioId) || p.linkScenarios[0];
                  return (
                    <div className="phone-recovery-plan" role="status">
                      <div className="phone-recovery-plan__title">{chosen.label}</div>
                      <div className="phone-recovery-plan__summary">{chosen.summary}</div>
                      <ol className="phone-recovery-plan__list">
                        {chosen.actions.map((stepText) => (
                          <li key={stepText}>{stepText}</li>
                        ))}
                      </ol>

                      <a href="tel:1930" className="phone-action-btn phone-action-btn--unsafe">
                        <Icon name="phone" size={16} />
                        <span>{t.recovery.call1930}</span>
                      </a>

                      <a
                        href="https://cybercrime.gov.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="phone-action-btn phone-action-btn--neutral"
                      >
                        <Icon name="globe" size={16} />
                        <span>{t.recovery.visitCybercrime}</span>
                      </a>

                      <button
                        type="button"
                        className="phone-action-btn phone-action-btn--neutral"
                        onClick={() => setLinkScenarioId(null)}
                      >
                        {p.tryAnotherScenario}
                      </button>
                    </div>
                  );
                })()
              )}
            </div>
          )}
        </div>

        <div className={`phone-navbar ${isIOS ? 'phone-navbar--ios' : ''}`}>
          <div className="phone-navbar__row">
            <button
              type="button"
              className="phone-nav-btn"
              onClick={handleBack}
              aria-label={p.back}
            >
              <Icon name="arrow-left" size={15} />
              <span>{p.back}</span>
            </button>
            <button
              type="button"
              className="phone-nav-btn"
              onClick={() => onSelectMode('home')}
              aria-label={p.home}
            >
              <Icon name="home" size={15} />
              <span>{p.home}</span>
            </button>
          </div>
          {isIOS && <div className="phone-home-indicator" aria-hidden="true" />}
        </div>
      </div>
    </div>
  );
}
