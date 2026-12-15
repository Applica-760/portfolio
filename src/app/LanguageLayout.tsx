import { useEffect } from 'react';
import { Navigate, Outlet, ScrollRestoration, useParams } from 'react-router-dom';
import Footer from '../components/common/Footer';

function LanguageLayout() {
  const { lang } = useParams();
  const language = lang === 'en' ? 'en' : 'ja';

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  if (lang !== language) return <Navigate to="/ja" replace />;

  return (
    <>
      <main>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  );
}

export default LanguageLayout;
