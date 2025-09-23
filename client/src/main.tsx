// Import necessary modules from React and React Router
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router";

/* ************************************************************************* */
import "./styles/global.css";

// Import the main app component
import App from "./App";
import Home from "./pages/Home";
import Affichage from "./pages/Affichage";
import Appro from "./pages/Appro";
import Stock0Page from "./pages/Stock0";
import ProductAdd from "./pages/ProductAdd";
import LecteurBankily from "./pages/LecteurBankily";
import RemoveBg from "./pages/RemoveBg";
import CartPage from "./pages/CartPage";
// Import additional components for new routes
// Try creating these components in the "pages" folder

// import About from "./pages/About";
// import Contact from "./pages/Contact";

/* ************************************************************************* */

// Create router configuration with routes
// You can add more routes as you build out your app!
const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/affichage",
        element: <Affichage />,
      },

      {
        path: "/appro",
        element: <Appro />,
      },

      {
        path: "/Stock0Page",
        element: <Stock0Page />,
      },
      {
        path: "/product-add",
        element: <ProductAdd />,
      },
      {
        path: "/lecteur-bankily",
        element: <LecteurBankily />,
      },
      {
        path: "/remove-bg",
        element: <RemoveBg />,
      },
      {
        path: "/cart",
        element: <CartPage />,
      },
    ],
  },
]);

/* ************************************************************************* */

// Find the root element in the HTML document
const rootElement = document.getElementById("root");
if (rootElement == null) {
  throw new Error(`Your HTML Document should contain a <div id="root"></div>`);
}

// Render the app inside the root element
createRoot(rootElement).render(<RouterProvider router={router} />);

/**
 * Helpful Notes:
 *
 * 1. Adding More Routes:
 *    To add more pages to your app, first create a new component (e.g., About.tsx).
 *    Then, import that component above like this:
 *
 *    import About from "./pages/About";
 *
 *    Add a new route to the router:
 *
 *      {
 *        path: "/about",
 *        element: <About />,  // Renders the About component
 *      }
 *
 * 2. Try Nested Routes:
 *    For more complex applications, you can nest routes. This lets you have sub-pages within a main page.
 *    Documentation: https://reactrouter.com/en/main/start/tutorial#nested-routes
 *
 * 3. Experiment with Dynamic Routes:
 *    You can create routes that take parameters (e.g., /users/:id).
 *    Documentation: https://reactrouter.com/en/main/start/tutorial#url-params-in-loaders
 */
