ServerEvents.tags('item', event => {

  const el_tubes = 
  [
    "copper",
    "tin",
    "bronze",
    "iron",
    "gold",
    "diamond",
    "emerald",
    "apatite",
    "lapis",
    "amber",
    "blaze",
    "ender",
  ]

  el_tubes.forEach(tube => {
    event.add('techboom:forestry_tubes', 'forestry:electron_tube_' + tube);
  })

  const boards = 
  [
    "basic",
    "enhanced",
    "refined",
    "intricate"
  ]

  boards.forEach(board => {
    event.add('techboom:forestry_circuits','forestry:circuit_board_' + board)
  })


  const forestry_packs = 
    [
        "miner",
        "digger",
        "forester",
        "hunter",
        "builder"
    ]

  forestry_packs.forEach(backpack => {

    event.add('techboom:forestry_backpacks', "forestry:" + backpack + "_bag");
    event.add('techboom:forestry_woven_backpacks', "forestry:" + backpack + "_bag_woven");

  })

  const managed_farms = 
  [
    "forestry:farm_gourd_managed",
    "forestry:farm_crops_managed",
    "forestry:farm_ender_managed",
    "forestry:farm_nether_managed",
    "forestry:farm_mushroom_managed",
    "forestry:arboretum_managed",
    "forestry:peat_bog_managed"
  ]

  managed_farms.forEach(farm => {
    event.add('techboom:forestry_managed_farm', farm);
  })
  
  const forestry_kits = 
  [
    "forestry:axe_kit",
    "forestry:hoe_kit",
    "forestry:sword_kit",
    "forestry:kit_pickaxe",
    "forestry:kit_shovel"
  ]
  
  forestry_kits.forEach(kit => {
    event.add('techboom:forestry_bronze_toolkit', kit);
  })

  const farm_blocks_materials = 
  [
    "stone_brick", "mossy_stone_brick","cracked_stone_brick",
    "brick",
    "brick_chiseled",//chiseled stone brick
    "sandstone", "cut_sandstone", "sandstone_chiseled",
    "brick_nether",
    "quartz", "quartz_lines", "quartz_chiseled"
    
  ]
  const farm_block_type = 
  [
    "plain",
    "gearbox",
    "hatch",
    "valve",
    "control"
  ]
  
  farm_blocks_materials.forEach(block =>{
      farm_block_type.forEach(type =>{
      event.add("techboom:forestry_farm_" + block, "forestry:farm_" + type + "_" + block);
      
      })
      
  farm_block_type.forEach(type =>{
      farm_blocks_materials.forEach(block =>{
         event.add("techboom:forestry_farm_" + type + "_blocks", "forestry:farm_" + type + "_" + block);
      })
    })
      
  })

})

ServerEvents.tags('fluid', event => {

  event.add('forge:ethanol','forestry:bio_ethanol');
    
  event.add('forge:plantoil','forestry:seed_oil');
})