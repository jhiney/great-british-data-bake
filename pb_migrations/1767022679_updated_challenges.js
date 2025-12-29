/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("pb_05_challs")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "qxdicmpz",
    "name": "bake_set_by",
    "type": "relation",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "collectionId": "ds4z1fhrmddebgb",
      "cascadeDelete": false,
      "minSelect": null,
      "maxSelect": 1,
      "displayFields": null
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("pb_05_challs")

  // remove
  collection.schema.removeField("qxdicmpz")

  return dao.saveCollection(collection)
})
