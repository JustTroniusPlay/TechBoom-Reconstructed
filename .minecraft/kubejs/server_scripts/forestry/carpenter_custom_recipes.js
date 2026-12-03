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
                Amount: 10000,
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
    
    //Fluix Crystals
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
        
        //Brass Gear
        event.custom({
            type: "forestry:carpenter",
            box: [{"item":"railcraft:zinc_gear"}],
            liquid: {
                Amount: 500,
                FluidName: 'forestry:seed_oil'
            },
            recipe: {
                type: "minecraft:crafting_shaped",
                category: "misc",
                key: {
                  "#": {item: "railcraft:rebar"},
                  "$": {tag: "forge:plates/brass" },
                  "%": {tag: "forge:slag"}
                },
                pattern: [
                "#$#",
                "$%$",
                "#$#"
                ],
                result: {
                count:1,
                item: "railcraft:brass_gear"
                },
                show_notification: true
            },
            time: 40
        });
        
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