ServerEvents.recipes(event => {

    event.custom({
            type: "forestry:carpenter",
            box: [],
            liquid: {
                Amount: 1000,
                FluidName: 'minecraft:water'
            },
            recipe: {
                type: "minecraft:crafting_shaped",
                category: "misc",
                key: {
                  "#": 
                  {
                      tag: "forge:dusts/redstone"
                  },
                  "$":
                  {
                    tag: "forge:gems/quartz" 
                  },
                  "%":
                  {
                    item: "ae2:charged_certus_quartz_crystal" 
                  }
                },
                pattern: [
                "#$#",
                "#%#"
                ],
                result: {
                count: 3,
                item: "ae2:fluix_crystal"
                },
                show_notification: true
            },
            time: 40
        });
})