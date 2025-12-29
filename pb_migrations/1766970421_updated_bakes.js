/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("pb_04_bakes")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "zvc5vfun",
    "name": "bake_type",
    "type": "relation",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "collectionId": "pb_06_types",
      "cascadeDelete": false,
      "minSelect": null,
      "maxSelect": null,
      "displayFields": null
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("pb_04_bakes")

  // remove
  collection.schema.removeField("zvc5vfun")

  return dao.saveCollection(collection)
})
