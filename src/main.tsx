import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsAndConditions from './pages/TermsAndConditions'
import Support from './pages/Support'
import Contact from './pages/Contact'
import PatchNotes from './pages/PatchNotes'
import DeleteAccount from './pages/DeleteAccount'
import NotFound from './pages/NotFound'
import './styles.css'

// Routes mirror the Wix prototype:
//   /                       Home
//   /about                  About / mission
//   /privacy-policy         Privacy Policy
//   /terms-and-conditions   Terms & Conditions
//   /support                Support / contact
//   /contact                Contact form and ways to reach us
//   /patch-notes            Patch notes / release history
//   /delete-account         Account deletion steps (Google Play Data safety link)
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home />, handle: { title: 'Home' } },
      { path: 'about', element: <About />, handle: { title: 'About' } },
      { path: 'privacy-policy', element: <PrivacyPolicy />, handle: { title: 'Privacy Policy' } },
      { path: 'terms-and-conditions', element: <TermsAndConditions />, handle: { title: 'Terms & Conditions' } },
      { path: 'support', element: <Support />, handle: { title: 'Support' } },
      { path: 'contact', element: <Contact />, handle: { title: 'Contact Us' } },
      { path: 'patch-notes', element: <PatchNotes />, handle: { title: 'Patch Notes' } },
      { path: 'delete-account', element: <DeleteAccount />, handle: { title: 'Delete Your Account' } },
      { path: '*', element: <NotFound />, handle: { title: 'Page Not Found' } },
    ],
  },
], { basename: import.meta.env.BASE_URL })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
