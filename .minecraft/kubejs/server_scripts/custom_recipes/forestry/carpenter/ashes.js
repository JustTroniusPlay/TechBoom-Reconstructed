ServerEvents.recipes(event => {
    
    event.custom({
            type: "forestry:carpenter",
            box: [],
            liquid: {
                Amount: 100,
                FluidName: 'forestry:seed_oil'
            },
            recipe: {
                type: "minecraft:crafting_shaped",
                category: "misc",
                key: {
                "#": {
                    tag: "forge:dusts/ash"
                },
                "%": {
                  tag: "forge:gems/apatite"
                }
                },
                pattern: [
                " # ",
                "#%#",
                " # "
                ],
                result: {
                count: 32,
                item: "forestry:fertilizer_compound"
                },
                show_notification: true
            },
            time: 80
        });
})