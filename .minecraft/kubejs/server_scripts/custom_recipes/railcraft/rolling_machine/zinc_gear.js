ServerEvents.recipes(event => {

    event.custom({
    "type": "railcraft:rolling",
    "key": {
        "a": {
        "tag": "forge:plates/zinc"
        },
        "b": {
        "item": "railcraft:bushing_gear"
        },
        "w": {
          "item":"forestry:beeswax"
        }
    },
    "pattern": [
        "waw",
        "aba",
        "waw"
    ],
    "result": {
        "count": 1,
        "item": "railcraft:zinc_gear"
    }
    });

})