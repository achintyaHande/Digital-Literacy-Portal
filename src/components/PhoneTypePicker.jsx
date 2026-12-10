import React from 'react';
import Icon from './Icon';

export default function PhoneTypePicker({
  phoneType = 'unsure',
  onSelectPhone,
  t,
  variant = 'banner',
}) {
  const pk = t.phonePicker;

  const options = [
    { id: 'android', label: pk.android, hint: pk.androidHint, icon: 'smartphone' },
    { id: 'ios', label: pk.ios, hint: pk.iosHint, icon: 'smartphone' },
    { id: 'unsure', label: pk.unsure, hint: pk.unsureHint, icon: 'help-circle' },
  ];

  return (
    <section
      className={`phone-picker phone-picker--${variant}`}
      aria-label={pk.title}
    >
      <div className="phone-picker__header">
        <h2 className="phone-picker__title">{pk.title}</h2>
        <p className="phone-picker__subtitle">{pk.subtitle}</p>
      </div>

      <div className="phone-picker__options" role="group" aria-label={pk.title}>
        {options.map((opt) => {
          const active = phoneType === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              className={`phone-picker-btn ${active ? 'is-active' : ''}`}
              onClick={() => onSelectPhone(opt.id)}
              aria-pressed={active}
            >
              <span className="phone-picker-btn__top">
                <Icon name={opt.icon} size={18} />
                <span className="phone-picker-btn__label">{opt.label}</span>
              </span>
              <span className="phone-picker-btn__hint">{opt.hint}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
