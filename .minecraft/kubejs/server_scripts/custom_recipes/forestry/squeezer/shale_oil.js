ServerEvents.recipes(event => {
  
  event.custom({
    "type": "forestry:squeezer",
    "chance": 0.05,
    "output": {"Amount":100,"FluidName":"crusty_chunks:crude_oil"},
    "remnant": {"Count":1,"id":"immersivegeology:normal_ore_bituminous"},
    "resources": [{"item":"crusty_chunks:shale_oil"}],
    "time": 120
  }).id('techbooms:forestry_crude_oil')
})