/*ServerEvents.recipes(event => {
  
  const metal = new Map([
    ["minecraft:iron_block",'ingots/iron'],
    ["minecraft:copper_block",'ingots/copper'],
    ["create:brass_block",'ingots/brass'],
    ['minecraft:redstone_block','dusts/redstone'],
    
    ['minecraft:iron_ingot','nuggets/iron'],
    ['minecraft:copper_ingot','nuggets/copper'],
    ['create:brass_ingot','nuggets/brass']
  ])
  
  metal.forEach( (resource, item) => 
  {
    let res = 'forge:' + resource
    event.custom({
      "type": "ad_astra:compressing",
      "cookingtime": 400,
      "energy": 20,
      "ingredient": {"count": 9,"tag": res},
      "result": {"count": 1,"id": item}
    
    })
  })
})*/