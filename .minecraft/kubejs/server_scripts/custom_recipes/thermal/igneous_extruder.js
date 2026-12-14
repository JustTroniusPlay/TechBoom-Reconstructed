ServerEvents.recipes(event => {
  
  let create_blocks = [
    "asurine",
    "veridium",
    "crimsite",
    "ochrum",
    "scorchia",
    "scoria"
  ]
  
  let below_blocks = [
    'create:experience_block',
    "thermal:lumium_block"
  ]
  below_blocks.forEach(below => {
    create_blocks.forEach(block => {
    event.recipes.thermal.rock_gen('create:' + block,
    below,
    'molten_vents:active_molten_' + block,
    600)
  })
  })
  
  
})