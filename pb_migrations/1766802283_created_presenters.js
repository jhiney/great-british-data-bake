/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "ds4z1fhrmddebgb",
    "created": "2025-12-27 02:24:43.298Z",
    "updated": "2025-12-27 02:24:43.298Z",
    "name": "presenters",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "wctc2erm",
        "name": "name",
        "type": "text",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "min": null,
          "max": null,
          "pattern": ""
        }
      },
      {
        "system": false,
        "id": "sqiunry1",
        "name": "role",
        "type": "select",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "maxSelect": 1,
          "values": [
            "Judge",
            "Host"
          ]
        }
      },
      {
        "system": false,
        "id": "xlxntr01",
        "name": "seasons",
        "type": "relation",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "collectionId": "pb_00_seasons",
          "cascadeDelete": false,
          "minSelect": null,
          "maxSelect": null,
          "displayFields": null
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
  const collection = dao.findCollectionByNameOrId("ds4z1fhrmddebgb");

  return dao.deleteCollection(collection);
})
