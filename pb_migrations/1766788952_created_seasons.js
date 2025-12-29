/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "pb_00_seasons",
    "created": "2025-12-26 22:42:32.109Z",
    "updated": "2025-12-26 22:42:32.109Z",
    "name": "seasons",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "season_number",
        "name": "season_number",
        "type": "number",
        "required": true,
        "presentable": true,
        "unique": false,
        "options": {
          "min": 1,
          "max": null,
          "noDecimal": true
        }
      },
      {
        "system": false,
        "id": "broadcast_yr",
        "name": "broadcast_year",
        "type": "number",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "min": 2010,
          "max": null,
          "noDecimal": true
        }
      }
    ],
    "indexes": [],
    "listRule": null,
    "viewRule": null,
    "createRule": null,
    "updateRule": null,
    "deleteRule": null,
    "options": {}
  });

  return Dao(db).saveCollection(collection);
}, (db) => {
  const dao = new Dao(db);
  const collection = dao.findCollectionByNameOrId("pb_00_seasons");

  return dao.deleteCollection(collection);
})
