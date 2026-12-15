import { createBrowserRouter, Navigate, type LoaderFunctionArgs } from 'react-router-dom';
import LanguageLayout from './LanguageLayout';
import HomePage from '../pages/Home/Page';
import LinksPage from '../pages/Links/Page';
import WorksPage from '../pages/Works/Page';
import WorkDetailPage from '../pages/Works/DitailPage';

const markdownFiles = import.meta.glob<string>('../contents/works/*/content.*.md', {
  query: '?raw',
  import: 'default',
});

function loadWorkContent({ params }: LoaderFunctionArgs) {
  const load = markdownFiles[`../contents/works/${params.id}/content.${params.lang}.md`];
  return load?.() ?? '';
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/ja" replace />,
  },
  {
    path: '/:lang',
    element: <LanguageLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'works',
        element: <WorksPage section="works" />,
      },
      {
        path: 'works/:id',
        loader: loadWorkContent,
        element: <WorkDetailPage section="works" />,
      },
      {
        path: 'experience',
        element: <WorksPage section="experience" />,
      },
      {
        path: 'experience/:id',
        loader: loadWorkContent,
        element: <WorkDetailPage section="experience" />,
      },
      {
        path: 'links',
        element: <LinksPage />,
      },
    ],
  },
], {
  basename: '/portfolio',
});
