ServerEvents.recipes(event => {
    
    event.custom({
    "type": "railcraft:coking",
    "cookingTime": 400,
    "creosoteOutput": 500,
    "experience": 0.0,
    "ingredient": {
        "item": "minecraft:coal"},
    "result": {
        "item": "immersiveengineering:coal_coke"
    }
    }).id('railcraft:coke_oven/coal_coke')

    event.custom({
    "type": "railcraft:coking",
    "cookingTime": 3600,
    "creosoteOutput": 5000,
    "experience": 0.0,
    "ingredient": {
      "item": "minecraft:coal_block"
    },
    "result": {
      "item": "thermal:coal_coke_block"
    }
    }).id("railcraft:coke_oven/coal_coke_block")
    
    event.custom({
    "type": "railcraft:coking",
    "cookingTime": 3600,
    "creosoteOutput": 5000,
    "experience": 0.0,
    "ingredient": {
      "item": "immersivegeology:storage_block_bituminous"
    },
    "result": {
      "item": "thermal:coal_coke_block"
    }
    }).id('techboom:railcraft/coke_oven/coal_coke_block_bituminous');
})