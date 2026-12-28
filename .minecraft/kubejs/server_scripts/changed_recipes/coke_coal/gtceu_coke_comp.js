ServerEvents.recipes(event => {
  
  let ids_coal = new Map([
    [1,["gtceu:coke_oven/coal_to_coke"]],
    [2,
      [
        "gtceu:shapeless/gem_to_gem_gem_coke",
        "gtceu:cutter/cut_coke_flawless_gem_to_gem_water",
        "gtceu:cutter/cut_coke_flawless_gem_to_gem",
        "gtceu:cutter/cut_coke_flawless_gem_to_gem_distilled_water"
      ]
    ],
    [9,["gtceu:forge_hammer/hammer_coke_block_to_gem"]],
    [16,
      [
        "gtceu:pyrolyse_oven/coal_to_coal_gas",
        "gtceu:pyrolyse_oven/coal_to_coke_creosote",
        "gtceu:pyrolyse_oven/coal_to_coke_creosote_nitrogen"
      ]
    ]
  ])
  
  ids_coal.forEach((arr_coal, amount) => {
    arr_coal.forEach(ids => {
      event.replaceOutput({id: ids},
  'gtceu:coke_gem', Item.of('immersiveengineering:coal_coke', amount))
    })
  })
  
  let ids_blocks = new Map([
    [1,["gtceu:coke_oven/coal_to_coke_block"]],
    [1,["gtceu:compressor/compress_coke_gem_to_block"]],
    [8,
      [
        "gtceu:pyrolyse_oven/coal_block_to_coke_creosote",
        "gtceu:pyrolyse_oven/coal_block_to_coal_gas",
        "gtceu:pyrolyse_oven/coal_block_to_coke_creosote_nitrogen"
      ]
    ]
  ])
  
  ids_blocks.forEach((arr_coal, amount) => {
    arr_coal.forEach(ids => {
      event.replaceOutput({id: ids},
  'gtceu:coke_block', Item.of('thermal:coal_coke_block', amount))
    })
  })
})