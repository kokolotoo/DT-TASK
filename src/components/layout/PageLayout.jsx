import React from 'react';

export function Header({ user, busy, onSignOut }) {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-icon">✓</span>
        <span>DT<span className="brand-accent">.</span>TASK</span>
      </div>
      {user ? (
        <div className="account">
          <span>{user.displayName || user.email}</span>
          <button type="button" onClick={onSignOut} disabled={busy}>Изход</button>
        </div>
      ) : (
        <span className="topbar-note">
          <span className="status-dot" /> ТВОЕТО МЯСТО ЗА ПЛАНОВЕ
        </span>
      )}
    </header>
  );
}

export function Intro({ today }) {
  const date = new Intl.DateTimeFormat('bg-BG', { day: 'numeric', month: 'long' });
  return (
    <section className="intro">
      <div>
        <p className="eyebrow">ПО-МАЛКО ХАОС, ПОВЕЧЕ ЯСНОТА</p>
        <h1>Планирай с лекота<span>.</span></h1>
        <p className="intro-copy">
          Всичко важно, на едно място. Избери ден и подреди задачите си.
        </p>
      </div>
      <div className="today-badge"><span>ДНЕС Е</span><strong>{date.format(today)}</strong></div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <span>DT.TASK <span className="footer-dot">●</span> ТВОЯТ ДЕН, ПОДРЕДЕН.</span>
      <span>СЪЗДАДЕНО ЗА ПО-СПОКОЙНИ ДНИ</span>
    </footer>
  );
}
