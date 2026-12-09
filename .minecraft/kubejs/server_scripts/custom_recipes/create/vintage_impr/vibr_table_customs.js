ServerEvents.recipes(event => {
  
  const metal = new Map([
    ["minecraft:iron_ingot",'storage_blocks/iron'],
    ["minecraft:copper_ingot",'storage_blocks/copper'],
    ["create:brass_ingot",'storage_blocks/brass'],
    ['minecraft:redstone','storage_blocks/redstone'],
    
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