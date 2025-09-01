import databaseClient from "../../../database/client";

import type { Result, Rows } from "../../../database/client";

type Item = {
  id: number;
  code: string;
  designation: string;
  casier: string;
  stock0: number;
  stock1: number;
  appro: number;
  image: string;
  user_id: number;
};

class ItemRepository {
  // The C of CRUD - Create operation

  async create(item: Omit<Item, "id">) {
      // Execute the SQL INSERT query to add a new item to la table "item" avec tous les champs
      const [result] = await databaseClient.query<Result>(
        `insert into item (code, designation, casier, stock0, stock1, appro, image, user_id)
         values (?, ?, ?, ?, ?, ?, ?, ?)`,
        [item.code, item.designation, item.casier, item.stock0, item.stock1, item.appro, item.image, item.user_id],
      );
      // Retourne l'ID du nouvel item
      return result.insertId;
  }

  // The Rs of CRUD - Read operations

  async read(id: number) {
    // Execute the SQL SELECT query to retrieve a specific item by its ID
    const [rows] = await databaseClient.query<Rows>(
      "select * from item where id = ?",
      [id],
    );

    // Return the first row of the result, which represents the item
    return rows[0] as Item;
  }

  async readAll() {
    // Execute the SQL SELECT query to retrieve all items from the "item" table
    const [rows] = await databaseClient.query<Rows>("select * from item");

    // Return the array of items
    return rows as Item[];
  }

  // The U of CRUD - Update operation
  // TODO: Implement the update operation to modify an existing item

  // async update(item: Item) {
  //   ...
  // }

  // The D of CRUD - Delete operation
  // TODO: Implement the delete operation to remove an item by its ID

  // async delete(id: number) {
  //   ...
  // }
}

export default new ItemRepository();
