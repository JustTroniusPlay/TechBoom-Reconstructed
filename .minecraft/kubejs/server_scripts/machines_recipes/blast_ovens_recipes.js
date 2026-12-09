ServerEvents.recipes(event => {
  
  event.remove({id: "immersiveengineering:crafting/blastbrick"});
  event.shaped(
  Item.of('immersiveengineering:blastbrick', 3), // arg 1: output
  [
    'ABA',
    'BCB', // arg 2: the shape (array of strings)
    'ABA'
  ],
  {
    A: 'tconstruct:scorched_brick',
    B: 'crusty_chunks:blast_furnace_brick',  //arg 3: the mapping object
    C: 'gtceu:invar_frame'
  })

  event.remove({id: "railcraft:blast_furnace_bricks"});
  event.shaped(
  Item.of('railcraft:blast_furnace_bricks', 18), // arg 1: output
  [
    'ABA',
    'DCD', // arg 2: the shape (array of strings)
    'ABA'
  ],
  {
    B: 'gtceu:heatproof_machine_casing',
    A: 'immersiveengineering:blastbrick',  //arg 3: the mapping object
    C: 'create:blaze_burner',
    D: 'gtceu:firebricks'
  })
  
  event.custom({
        "type": "forestry:fabricator",
        "molten": {"Amount":8000,"FluidName":"forestry:glass"},
        "plan": [{"item":"forestry:flexible_casing"}],
        "recipe": {
          "type": "minecraft:crafting_shaped",
          "category": "building",
          "key": {
              "#":{"item":"tconstruct:seared_bricks"},
              "$":{"item":"minecraft:polished_blackstone_bricks"},
              "%":{"item":"railcraft:abyssal_bricks"},
              "&":{"item":"gtceu:heatproof_machine_casing"}
            },
          "pattern": ["#$#","%&%","#$#"],
          "result": {"count":2,"item":"railcraft:blast_furnace_bricks"},
          "show_notification": true
  }}).id("techboom:railcraft_blast_brick_fabricator")
})