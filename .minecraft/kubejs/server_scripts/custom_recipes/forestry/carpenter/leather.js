ServerEvents.recipes(event => {
  
  event.custom({
            type: "forestry:carpenter",
            box: [{tag: "forge:dusts/salt"}],
            liquid: {
                Amount: 100,
                FluidName: 'minecraft:water'
            },
            recipe: {
                type: "minecraft:crafting_shaped",
                category: "misc",
                key: {
                "#": {
                    item: "minecraft:rotten_flesh"
                },
                },
                pattern: [
                "###",
                "# #",
                "###"
                ],
                result: {
                count: 8,
                item: "minecraft:leather"
                },
                show_notification: true
            },
            time: 90
        }).id('techboom:salt_leather_carpenter');
  
})