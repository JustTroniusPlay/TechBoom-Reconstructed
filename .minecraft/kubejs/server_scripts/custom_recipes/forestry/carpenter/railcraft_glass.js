ServerEvents.tags('item', event => {
  
  let ingots = [
    "#forge:ingots/iron",
    "#forge:ingots/nickel",
    "#forge:ingots/invar",
    "#forge:ingots/tin",
    "#forge:ingots/brass"
  ]
  
  ingots.forEach(ingot =>{
    event.add('techboom:strengthened_glass_ingots', ingot);
  })
  
})

ServerEvents.recipes(event => {
  
  event.custom({
            type: "forestry:carpenter",
            box: [{tag: "forge:dusts/saltpeter"}],
            liquid: {
                Amount: 1000,
                FluidName: 'minecraft:water'
            },
            recipe: {
                type: "minecraft:crafting_shaped",
                category: "misc",
                key: {
                "&": {
                    tag: 'techboom:strengthened_glass_ingots'
                },
                "#":{
                 tag: "forge:glass"
                }
                },
                pattern: [
                "###",
                "#&#",
                "###"
                ],
                result: {
                count: 8,
                item: "railcraft:white_strengthened_glass"
                },
                show_notification: true
            },
            time: 90
        }).id('techboom:strengthened_glass_forestry');
  
})