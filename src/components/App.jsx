import React, { useState } from 'react';
import { Alert, App as AntApp } from 'antd';
import { isFirebaseConfigured } from '../config/firebase.js';
import { useAuth } from '../hooks/useAuth.js';
import { useCalendar } from '../hooks/useCalendar.js';
import { useTasks } from '../hooks/useTasks.js';
import { useTaskForm } from '../hooks/useTaskForm.js';
import { useTaskActions } from '../hooks/useTaskActions.js';
import { useMonthDeletion } from '../hooks/useMonthDeletion.js';
import AuthScreen from './auth/AuthScreen.jsx';
import CalendarCard from './calendar/CalendarCard.jsx';
import DayCard from './tasks/DayCard.jsx';
import { Header, Intro, Footer } from './layout/PageLayout.jsx';

export default function App() {
  const { message, modal } = AntApp.useApp();
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const auth = useAuth(setError);
  const calendar = useCalendar(() => setNotice(''));
  const tasks = useTasks(auth.user, calendar.first, calendar.last, setError);
  const form = useTaskForm(auth.user, calendar.selected, setError, message);
  const actions = useTaskActions(setError, message, modal);
  const deletion = useMonthDeletion(calendar, form.saving, setError, setNotice, modal);

  return (
    <div className="app-shell">
      <Header
        user={auth.user}
        busy={auth.busy || deletion.clearing}
        onSignOut={() => auth.signOut(form.reset)}
      />
      
      <main className="page">
        <Intro today={calendar.today} />
        {error && (
          <Alert className="app-alert" type="error" showIcon title={error}
            closable onClose={() => setError('')} />
        )}
        {notice && (
          <Alert className="app-alert" type="success" showIcon title={notice}
            closable onClose={() => setNotice('')} />
        )}
        {!isFirebaseConfigured || auth.loading || !auth.user ? (
          <AuthScreen configured={isFirebaseConfigured} auth={auth} />
        ) : (
          <div className="workspace">
            <CalendarCard calendar={calendar} tasks={tasks} deletion={deletion}
              saving={form.saving} />
            <DayCard calendar={calendar} tasks={tasks} form={form}
              actions={actions} clearing={deletion.clearing} />
          </div>
        )}
        <Footer />
      </main>
    </div>
  );
}
