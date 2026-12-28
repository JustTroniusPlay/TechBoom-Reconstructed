ServerEvents.recipes(event => {

  event.replaceInput({id:"gtceu:coke_oven/coal_to_coke"},
    "minecraft:coal",
    ["minecraft:coal", "immersivegeology:normal_ore_bituminous"]
  )
    
  event.replaceInput({id:"gtceu:coke_oven/coal_to_coke_block"},
    "minecraft:coal_block",
    ["minecraft:coal_block", "immersivegeology:storage_block_bituminous"]
  )
  event.replaceOutput({id: "gtceu:coke_oven/coal_to_coke_block"},
  'gtceu:coke_block', 'thermal:coal_coke_block')
  
  event.replaceInput({id:"immersivetechnology:advanced_coke_oven/coke_block"},
    "minecraft:coal_block",
    ["minecraft:coal_block", "immersivegeology:storage_block_bituminous"]
  )

  event.custom({
    "type": "railcraft:coking",
    "cookingTime": 400,
    "creosoteOutput": 500,
    "experience": 0.0,
    "ingredient": {
        "item": "immersivegeology:normal_ore_bituminous"
    },
    "result": {
        "item": "immersiveengineering:coal_coke"
    }
    }).id('techboom:railcraft/coke_oven/coal_coke_bituminous')
    
  event.custom({
    "type": "immersivetechnology:advanced_coke_oven",
    "conditions": [
      {
        "type": "forge:not",
        "value": {"type":"forge:tag_empty","tag":"forge:coal_coke"}
      }
    ],
    "creosote": 500,
    "input": {"item":"immersivegeology:normal_ore_bituminous"},
    "result": {"tag":"forge:coal_coke"},
    "time": 600
  }).id('techboom:immersivetechnology/advanced_coke_oven/coke_bituminous')
    
})