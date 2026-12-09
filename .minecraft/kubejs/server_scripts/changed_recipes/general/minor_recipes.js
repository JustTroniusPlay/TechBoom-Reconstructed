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
    
    const rose_golds  = [
      "mca:rose_gold_ingot",
      "tconstruct:rose_gold_ingot",
      "thermal:rose_gold_ingot"
    ]
    rose_golds.forEach(gold =>{
      event.replaceOutput({output:gold}, gold, 'gtceu:rose_gold_ingot')
    })
    
})