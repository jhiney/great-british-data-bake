/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("pb_04_bakes")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "xktgd6g0",
    "name": "bake_brief",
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
  const collection = dao.findCollectionByNameOrId("pb_04_bakes")

  // remove
  collection.schema.removeField("xktgd6g0")

  return dao.saveCollection(collection)
})
