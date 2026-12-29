import React from 'react';

export default function AuthScreen({ configured, auth }) {
  if (!configured) {
    return (
      <div className="auth-card">
        <div className="empty-icon">✳</div>
        <h2>Остава една стъпка</h2>
        <p>Свържи Firebase, за да включиш входа с Google и общия календар.
          Инструкциите са в README файла на проекта.</p>
      </div>
    );
  }
  if (auth.loading) {
    return <div className="auth-card" role="status">Проверка на входа...</div>;
  }
  return (
    <div className="auth-card">
      <div className="empty-icon">✳</div>
      <p className="eyebrow">ДОБРЕ ДОШЪЛ</p>
      <h2>Твоите планове те очакват.</h2>
      <p>Влез с Google, за да отвориш общия календар и да планираш заедно с останалите.</p>
      <button className="google-button" type="button" onClick={auth.signIn} disabled={auth.busy}>
        <span>G</span> {auth.busy ? 'Влизане...' : 'Вход с Google'}
      </button>
      <small>Всеки влязъл потребител може да вижда и променя всички задачи.</small>
    </div>
  );
}
