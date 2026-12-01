ServerEvents.tags('item', event => {
  event.add('forge:ores/quartz','gtceu:netherrack_nether_quartz_ore');
  
})

ServerEvents.recipes(event => {

    event.remove({id: "regions_unexplored:redstone_from_blasting_raw_redstone_block"});

    event.remove({id: "regions_unexplored:redstone_from_smelting_raw_redstone_block"});

    event.replaceInput(
        {id: "adpother:aerometer"},
        'minecraft:comparator',
        'minecraft:repeater'
    )
    
    event.replaceInput({input: "minecraft:nether_quartz_ore"},
    "minecraft:nether_quartz_ore",
    "gtceu:netherrack_nether_quartz_ore")
    
})