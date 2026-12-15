import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './Home';
import Header from './commen/Header';
import Footer from './commen/footer';

import PrivacyPolicy from './PrivacyPolicy';
import TermsAndConditions from './Term&Condition';
import ThankYou from './commen/ThankYou';
import ScrollToTop from './commen/ScrollToTop';
// import TermsAndConditions from './TermsAndConditions';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route
          path="/"
          element={
            <>
            <Header />
              <Home />
              <Footer />
            </>
          }
        />
                <Route
          path="/thank-you"
          element={
            <>
              <Header />
              <ThankYou />
              <Footer />
            </>
          }
        />

        <Route
          path="/privacy-policy"
          element={
            <>
              <Header />
              <PrivacyPolicy />
              <Footer />
            </>
          }
        />

        <Route
          path="/terms-and-conditions"
          element={
            <>
              <Header />
              <TermsAndConditions />
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
