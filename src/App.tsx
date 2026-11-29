import './App.css';
import AdBanner from './components/AdBanner';
import Dashboard from './components/Dashboard';
import SearchSection from './components/SearchSection';
import TopSection from './components/TopSection';

/** Собирает главные секции страницы в порядке, показанном на макете */
function App() {
  return (
    <main className="page">
      <TopSection />
      <SearchSection />
      <AdBanner />
      <Dashboard />
    </main>
  );
}

export default App;
