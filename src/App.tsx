import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';
import { AuthProvider } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import ProtectedRoute from './components/ProtectedRoute';
import AppShell from './components/common/AppShell';
import Login from './pages/Login';
import EditorView from './components/views/EditorView';
import IDECanvasView from './components/views/IDECanvasView';
import SwarmView from './components/views/SwarmView';
import AgentChatView from './components/views/AgentChatView';
import GitRoomView from './components/views/GitRoomView';
import SentinelView from './components/views/SentinelView';
import SettingsView from './components/views/SettingsView';
import AdminView from './components/views/AdminView';
import AboutView from './components/views/AboutView';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DataProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route
                element={
                  <ProtectedRoute>
                    <AppShell />
                  </ProtectedRoute>
                }
              >
                <Route path="/" element={<Navigate to="/editor" replace />} />
                <Route path="/editor" element={<EditorView />} />
                <Route path="/ide" element={<IDECanvasView />} />
                <Route path="/swarm" element={<SwarmView />} />
                <Route path="/agents" element={<AgentChatView />} />
                <Route path="/git-room" element={<GitRoomView />} />
                <Route path="/sentinel" element={<SentinelView />} />
                <Route path="/settings" element={<SettingsView />} />
                <Route path="/admin" element={<AdminView />} />
                <Route path="/about" element={<AboutView />} />
              </Route>
              <Route path="*" element={<Navigate to="/editor" replace />} />
            </Routes>
          </BrowserRouter>
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
