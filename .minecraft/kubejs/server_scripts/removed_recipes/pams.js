ServerEvents.recipes(event => {
    
    event.remove({id: "pamhc2foodcore:saltitem"});

    event.remove({id: "minecraft:wheat"});
    event.remove({id: "pamhc2foodcore:bread_dough"});
    event.remove({id: "create:splashing/wheat_flour"});
    event.remove({id: "regions_unexplored:barley_smelting"});
    event.remove({id: "regions_unexplored:barley_smoking"});
    event.remove({id: "minecraft:bread"});
    event.remove({id: "gtceu:shaped/flour_to_dough"});
    event.remove({id: "pamhc2crops:bread_grain"});
    event.remove({id: "create:crafting/appliances/dough"});
    event.replaceInput(
        {id: "create:milling/wheat"},
        "minecraft:wheat",
        '#forge:grain/wheat'
    )

    event.shapeless(
  Item.of('pamhc2trees:apple_sapling', 1), // arg 1: output
  [
    'regions_unexplored:apple_oak_sapling',
  ])

    
})