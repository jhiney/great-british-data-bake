/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("pb_04_bakes")

  // remove
  collection.schema.removeField("bake_episode")

  // remove
  collection.schema.removeField("bake_type")

  // remove
  collection.schema.removeField("xktgd6g0")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "bake_chall",
    "name": "challenge",
    "type": "relation",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "collectionId": "pb_05_challs",
      "cascadeDelete": true,
      "minSelect": null,
      "maxSelect": 1,
      "displayFields": [
        "brief",
        "type"
      ]
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("pb_04_bakes")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "bake_episode",
    "name": "episode",
    "type": "relation",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "collectionId": "pb_01_episodes",
      "cascadeDelete": true,
      "minSelect": null,
      "maxSelect": 1,
      "displayFields": [
        "title"
      ]
    }
  }))

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "bake_type",
    "name": "challenge_type",
    "type": "select",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "maxSelect": 1,
      "values": [
        "Signature",
        "Technical",
        "Showstopper"
      ]
    }
  }))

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

  // remove
  collection.schema.removeField("bake_chall")

  return dao.saveCollection(collection)
})
