import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Restoration from "./pages/Restoration";
import Calculator from "./pages/Calculator";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import ChatWidget from "./components/ChatWidget";
import QuoteBasketDrawer from "./components/QuoteBasketDrawer";
import SEORunner from "./components/SEORunner";
import { ThemeProvider } from "./hooks/useTheme";
import { LanguageProvider } from "./hooks/useLanguage";
import { QuoteBasketProvider } from "./hooks/useQuoteBasket";

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <QuoteBasketProvider>
          <BrowserRouter>
            <SEORunner />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalogo" element={<Catalog />} />
              <Route path="/produtos" element={<Catalog />} />
              <Route path="/about" element={<About />} />
              <Route path="/empresa" element={<About />} />
              <Route path="/servicos" element={<Services />} />
              <Route path="/solucoes-industriais" element={<Services />} />
              <Route path="/projetos" element={<Projects />} />
              <Route path="/restauro" element={<Restoration />} />
              <Route path="/calculadora" element={<Calculator />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
            <QuoteBasketDrawer />
            <ChatWidget />
          </BrowserRouter>
        </QuoteBasketProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
