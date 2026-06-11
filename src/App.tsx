import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { CartProvider } from "./context/CartContext";
import CartDrawer from "./components/CartDrawer";
import Index from "./pages/Index";
import ProductsPage from "./pages/ProductsPage";
import BranchesPage from "./pages/BranchesPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

const App = () => (
  <AppProvider>
    <CartProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <CartDrawer />
          <Routes>
            <Route path="/"           element={<Index />} />
            <Route path="/productos"  element={<ProductsPage />} />
            <Route path="/sucursales" element={<BranchesPage />} />
            <Route path="*"           element={<Index />} />
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </CartProvider>
  </AppProvider>
);

export default App;
