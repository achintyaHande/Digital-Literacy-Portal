import React from 'react';
import Icon from './Icon';

export default function BigButton({
  children,
  onClick,
  variant = 'primary',
  icon = null,
  disabled = false,
  fullWidth = false,
  size = 'default',
  type = 'button',
  ariaLabel,
  className = '',
}) {
  const classes = [
    'big-btn',
    `big-btn--${variant}`,
    size !== 'default' ? `big-btn--${size}` : '',
    fullWidth ? 'big-btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {icon && <Icon name={icon} size={18} className="big-btn__icon" />}
      <span className="big-btn__label">{children}</span>
    </button>
  );
}
