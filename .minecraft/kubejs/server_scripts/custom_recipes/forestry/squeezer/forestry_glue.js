ServerEvents.recipes(event => {
  
  event.custom({
    "type": "forestry:squeezer",
    "chance": 0.0,
    "output": {"Amount":50,"FluidName":"gtceu:glue"},
    "remnant": {"Count":0,"id":"minecraft:air"},
    "resources": [{"tag":"techboom:resins"}],
    "time": 60
  }).id('techbooms:forestry_glue')
})