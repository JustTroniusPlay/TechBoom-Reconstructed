ServerEvents.recipes(event => {
  
  const cacti = "pamhc2crops:barrelcactusitem";
  const seed = "pamhc2crops:barrelcactusseeditem"
  
  event.recipes.create.compacting([Fluid.of("minecraft:water", 1000), seed], cacti).id("techboom:compacting/cacti_water")
  
  event.recipes.gtceu.extractor("techboom:extractor/cacti_water")
  .itemInputs("1x " + cacti)
  .outputFluids(Fluid.of('minecraft:water', 1000))
  .itemOutputs(seed)
  .duration(20)
  .EUt(32)
  
  event.recipes.thermal.press([Fluid.of("minecraft:water", 1000), seed], cacti).id("techboom:press/cacti_water")
  
  event.custom({
    "type": "forestry:squeezer",
    "chance": 1.0,
    "output": {"Amount":1000,"FluidName":"minecraft:water"},
    "remnant": {"Count":1,"id":seed},
    "resources": [{"item":cacti}],
    "time": 20
  }).id('techbooms:squeezer/cacti_water')
  
  event.custom(
  {
    "type": "immersiveengineering:squeezer",
    "energy": 6400,
    "fluid": {"amount": 1000,"fluid":"minecraft:water"},
    "input": {
      "base_ingredient": {"item":cacti},
      "count": 1
    },
    "result": {"item":seed},
    "time": 80
  }).id("techboom:industrialsqueezer/caacti_water")
})