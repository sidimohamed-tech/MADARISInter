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
import LivCom from "./pages/LivCom";
import Appro from "./pages/Appro";
import Traités from "./pages/Traités";
import Rupture from "./pages/Rupture";
import ApproDepôts from "./pages/ApproDepôts";
import ProductCapture from "./pages/ProductCapture";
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
        path: "/livCom",
        element: <LivCom />,
      },
      {
        path: "/appro",
        element: <Appro />,
      },
      {
        path: "/traités",
        element: <Traités />,
      },
      {
        path: "/rupture",
        element: <Rupture />,
      },
      {
        path: "/approdepôts",
        element: <ApproDepôts />,
      },
      {
        path: "/product-capture",
        element: <ProductCapture />,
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
