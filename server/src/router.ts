import express from "express";

const router = express.Router();

/* ************************************************************************* */
// Define Your API Routes Here
/* ************************************************************************* */

// Define item-related routes
import itemActions from "./modules/item/itemActions";
import approActions from "./modules/approActions";
import imagesAction from "./modules/Images/imageAction";
import AlertesActions from "./modules/alertes/AlertesActions";
router.post("/api/add-product", imagesAction.addProduct);
router.get("/api/items", itemActions.browse);
router.get("/api/items/:id", itemActions.read);
router.post("/api/items", itemActions.add);
router.get("/api/appro", approActions.fetchData);
router.post("/api/save-reports", approActions.saveReports);
router.post("/api/telegram-alert", AlertesActions.sendAlert);
router.post("/api/save-cart-report", approActions.saveReportCart);

/* ************************************************************************* */

export default router;
