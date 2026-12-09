ServerEvents.recipes(event => {

    const creo = 
    [
        //'tfmg:creosote',
        'thermal:creosote',
        'gtceu:creosote',
        'immersiveengineering:creosote',
        'railcraft:creosote'
    ]

    //Wooden Ties
    creo.forEach(creo => {
        event.custom({
            type: "forestry:carpenter",
            box: [],
            liquid: {
                Amount: 1000,
                FluidName: creo
            },
            recipe: {
                type: "minecraft:crafting_shaped",
                category: "misc",
                key: {
                "#": {
                    tag: "minecraft:wooden_slabs"
                },
                },
                pattern: [
                "###"
                ],
                result: {
                count: 4,
                item: "railcraft:wooden_tie"
                },
                show_notification: true
            },
            time: 60
        });

        //Treated Planks by 1
        event.custom({
            type: "forestry:carpenter",
            box: [],
            liquid: {
                Amount: 125,
                FluidName: creo
            },
            recipe: {
                type: "minecraft:crafting_shaped",
                category: "misc",
                key: {
                "#": {
                    tag: "minecraft:planks"
                },
                },
                pattern: [
                " # "
                ],
                result: {
                count: 1,
                item: "immersiveengineering:treated_wood_horizontal"
                },
                show_notification: true
            },
            time: 20
        });

        //Treated Planks by 8
        event.custom({
            type: "forestry:carpenter",
            box: [],
            liquid: {
                Amount: 1000,
                FluidName: creo
            },
            recipe: {
                type: "minecraft:crafting_shaped",
                category: "misc",
                key: {
                "#": {
                    tag: "minecraft:planks"
                },
                },
                pattern: [
                "###",
                "# #",
                "###"
                ],
                result: {
                count: 8,
                item: "immersiveengineering:treated_wood_horizontal"
                },
                show_notification: true
            },
            time: 60
        });
        
        event.custom({
            type: "forestry:carpenter",
            box: [{tag: "forge:dusts/saltpeter"}],
            liquid: {
                Amount: 5000,
                FluidName: creo
            },
            recipe: {
                type: "minecraft:crafting_shaped",
                category: "misc",
                key: {
                  "#": {tag: "forge:plates/bronze"},
                  "$":{item: "railcraft:rebar" },
                  "%":{item: "railcraft:charge_coil"},
                  "T":{item: "railcraft:charge_terminal"},
                  "C":{item: "forestry:circuit_board_enhanced"}
                },
                pattern: [
                "#T#",
                "$%$",
                "#C#"
                ],
                result: {
                count: 1,
                item: "forestry:sturdy_machine"
                },
                show_notification: true
            },
            time: 60
        });
    })
})