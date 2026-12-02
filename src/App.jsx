import { useState } from 'react';
import StudentRegistration from './StudentRegistration';
import BlogApp from './BlogApp';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('all');

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>React Assignment</h1>
        <nav className="tab-nav">
          <button
            type="button"
            className={activeTab === 'all' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('all')}
          >
            Show Both
          </button>
          <button
            type="button"
            className={activeTab === 'students' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('students')}
          >
            Student Registration
          </button>
          <button
            type="button"
            className={activeTab === 'blog' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('blog')}
          >
            Blog App
          </button>
        </nav>
      </header>

      <main className="main-grid">
        {(activeTab === 'all' || activeTab === 'students') && (
          <StudentRegistration />
        )}
        {(activeTab === 'all' || activeTab === 'blog') && <BlogApp />}
      </main>
    </div>
  );
}