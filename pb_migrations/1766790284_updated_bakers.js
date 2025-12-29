/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("pb_02_bakers")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "baker_ctry",
    "name": "country",
    "type": "text",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "min": null,
      "max": null,
      "pattern": ""
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("pb_02_bakers")

  // remove
  collection.schema.removeField("baker_ctry")

  return dao.saveCollection(collection)
})
