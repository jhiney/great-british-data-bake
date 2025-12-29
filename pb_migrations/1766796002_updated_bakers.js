/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("pb_02_bakers")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "eilk8kki",
    "name": "age",
    "type": "number",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "min": null,
      "max": null,
      "noDecimal": false
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("pb_02_bakers")

  // remove
  collection.schema.removeField("eilk8kki")

  return dao.saveCollection(collection)
})
