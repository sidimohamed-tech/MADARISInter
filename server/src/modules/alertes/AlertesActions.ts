import { sendTelegramAlert } from "./telegramAlert";
import router from "../../router";
import type { Request, Response, NextFunction } from "express";
// Route pour envoyer une alerte Telegram
const sendAlert = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await sendTelegramAlert(req.body);
    res.status(200).json({ success: true });
  } catch (err) {
    const errorMessage =
      typeof err === "object" && err !== null && "message" in err
        ? (err as { message: string }).message
        : String(err);
    res.status(500).json({ success: false, error: errorMessage });
  }
};
export default { sendAlert };
