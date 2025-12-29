/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "pb_06_types",
    "created": "2025-12-28 16:01:41.638Z",
    "updated": "2025-12-28 16:01:41.638Z",
    "name": "bake_types",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "type_name",
        "name": "name",
        "type": "text",
        "required": true,
        "presentable": true,
        "unique": true,
        "options": {
          "min": null,
          "max": null,
          "pattern": ""
        }
      },
      {
        "system": false,
        "id": "type_cat",
        "name": "category",
        "type": "select",
        "required": true,
        "presentable": true,
        "unique": false,
        "options": {
          "maxSelect": 1,
          "values": [
            "Cake",
            "Bread",
            "Biscuit",
            "Pastry",
            "Patisserie",
            "Dessert",
            "Chocolate",
            "Sugar Work",
            "Batter",
            "Savoury",
            "Dairy",
            "Alternative Ingredients",
            "Other"
          ]
        }
      }
    ],
    "indexes": [],
    "listRule": "",
    "viewRule": "",
    "createRule": null,
    "updateRule": null,
    "deleteRule": null,
    "options": {}
  });

  return Dao(db).saveCollection(collection);
}, (db) => {
  const dao = new Dao(db);
  const collection = dao.findCollectionByNameOrId("pb_06_types");

  return dao.deleteCollection(collection);
})
