import React from 'react';

export default function Section({
  id,
  heading,
  subheading,
  body,
  align = 'left',
  className = '',
  children,
  actions
}) {
  return (
    <section id={id} className={`chapter chapter--${align} ${className}`.trim()}>
      <div className="chapter__content reveal">
        {subheading ? <p className="chapter__subheading">{subheading}</p> : null}
        <h2 className="chapter__heading">{heading}</h2>
        {body ? <p className="chapter__body">{body}</p> : null}
        {children}
        {actions ? <div className="chapter__actions">{actions}</div> : null}
      </div>
    </section>
  );
}
