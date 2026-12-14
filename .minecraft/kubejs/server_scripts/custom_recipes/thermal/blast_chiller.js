ServerEvents.recipes(event => {
  
  event.recipes.thermal.chiller('#forge:rods/electrum',[
    Fluid.of("gtceu:electrum", 72),
    Item.of("thermal:chiller_rod_cast")
    ])
    
  event.recipes.thermal.chiller(Item.of('thermal:rubber', 3),[
    Fluid.of("thermal:latex", 1000),
    Item.of("thermal:chiller_ball_cast")
    ])
})