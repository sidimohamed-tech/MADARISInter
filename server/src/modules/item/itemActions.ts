import type { RequestHandler } from "express";

// Import access to data
import itemRepository from "./itemRepository";

// The B of BREAD - Browse (Read All) operation
const browse: RequestHandler = async (req, res, next) => {
  try {
    // Fetch all items
    const items = await itemRepository.readAll();
    res.json(items);
  } catch (err) {
    next(err);
  }
};

const read: RequestHandler = async (req, res, next) => {
  try {
    const itemId = Number(req.params.id);
    const item = await itemRepository.read(itemId);
    if (item == null) {
      res.sendStatus(404);
    } else {
      res.json(item);
    }
  } catch (err) {
    next(err);
  }
};
// The A of BREAD - Add (Create) operation
const add: RequestHandler = async (req, res, next) => {
  try {
    // Extraction complète des données du produit depuis le body
    const newItem = {
      code: req.body.code,
      designation: req.body.designation,
      casier: req.body.casier,
      stock0: req.body.stock0,
      stock1: req.body.stock1,
      appro: req.body.appro,
      image: req.body.image,
      user_id: req.body.user_id,
    };
    // Création de l'item
    const insertId = await itemRepository.create(newItem);
    // Réponse HTTP 201 avec l'ID
    res.status(201).json({ insertId });
  } catch (err) {
    next(err);
  }
};

export default { browse, read, add };
