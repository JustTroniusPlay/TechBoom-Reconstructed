ServerEvents.recipes(event => {

    event.custom({
    "type": "railcraft:rolling",
    "key": {
        "a": {
        "tag": "forge:ingots/osmium"
        }
    },
    "pattern": [
        "aa ",
        "aa ",
        "   "
    ],
    "result": {
        "count": 4,
        "item": "gtceu:osmium_plate"
    }
    });
    
    event.custom({
    "type": "railcraft:rolling",
    "key": {
        "a": {
        "tag": "forge:plates/osmium"
        }
    },
    "pattern": [
        "aa ",
        "aa ",
        "   "
    ],
    "result": {
        "count": 2,
        "item": "gtceu:double_osmium_plate"
    }
    });
})