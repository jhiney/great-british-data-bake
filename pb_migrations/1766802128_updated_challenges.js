/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("pb_05_challs")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "tf2asrmu",
    "name": "time_limit",
    "type": "number",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "min": null,
      "max": null,
      "noDecimal": true
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("pb_05_challs")

  // remove
  collection.schema.removeField("tf2asrmu")

  return dao.saveCollection(collection)
})
