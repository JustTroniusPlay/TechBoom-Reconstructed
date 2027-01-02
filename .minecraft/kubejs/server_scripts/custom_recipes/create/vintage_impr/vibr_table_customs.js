ServerEvents.recipes(event => {
  
  const metal = new Map([
    ["minecraft:iron_ingot",'storage_blocks/iron'],
    ["minecraft:copper_ingot",'storage_blocks/copper'],
    ["create:brass_ingot",'storage_blocks/brass'],
    ['minecraft:redstone','storage_blocks/redstone'],
    ["thermal:steel_ingot",'storage_blocks/steel'],
    ["thermal:constantan_ingot",'storage_blocks/constantan'],
    ["minecraft:coal",'storage_blocks/coal'],
    ["minecraft:diamond",'storage_blocks/diamond'],
    ["thermal:ruby",'storage_blocks/ruby'],
    ["minecraft:emerald",'storage_blocks/emerald'],
    
    ["minecraft:iron_nugget", "ingots/iron"],
    ["create:copper_nugget", "ingots/copper"],
    ["create:brass_nugget", "ingots/brass"]
  ])
  
  metal.forEach( (packed, items) =>{
    let item =  "forge:" + packed
    event.custom({
    "type": "vintageimprovements:vibrating",
    "ingredients": [{"tag": item}],
    "results": [{"item": items,"count": 9}],
    "processingTime": 240
  })
  })
  
})