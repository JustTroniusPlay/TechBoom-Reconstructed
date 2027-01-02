ServerEvents.recipes(event => {
  
  const metal = new Map([
    ["minecraft:iron_block",'ingots/iron'],
    ["minecraft:copper_block",'ingots/copper'],
    ["create:brass_block",'ingots/brass'],
    ['minecraft:redstone_block','dusts/redstone'],
    ["thermal:steel_block",'ingots/steel'],
    ["minecraft:coal_block",'gems/coal'],
    ["minecraft:diamond_block",'gems/diamond'],
    ["thermal:constantan_block",'ingots/constantan'],
    ["thermal:ruby_block",'gems/ruby'],
    ["minecraft:emerald_block",'gems/emerald'],
    
    
    ['minecraft:iron_ingot','nuggets/iron'],
    ['minecraft:copper_ingot','nuggets/copper'],
    ['create:brass_ingot','nuggets/brass'],
    ["thermal:steel_ingot",'nuggets/steel']
  ])
  
  metal.forEach( (resource, block) => 
  {
    let res = 'forge:' + resource
    event.custom({
    "type": "vintageimprovements:pressurizing",
    "ingredients": [
      {"tag": res},
      {"tag": res},
      {"tag": res},
      {"tag": res},
      {"tag": res},
      {"tag": res},
      {"tag": res},
      {"tag": res},
      {"tag": res},
    ],
    "results": [{"item": block,"count": 1}],
    "processingTime": 600
  }) 
  })
  
  const quarter = new Map([
    ["minecraft:clay",'clay']
  ])
  
  quarter.forEach( (ingot, block) => 
  {
    let res = 'forge:ingots/' + ingot
    event.custom({
    "type": "vintageimprovements:pressurizing",
    "ingredients": [
      {"tag": res},
      {"tag": res},
      {"tag": res},
      {"tag": res},
    ],
    "results": [{"item": block,"count": 1}],
    "processingTime": 300
  }) 
  })
  
  
})