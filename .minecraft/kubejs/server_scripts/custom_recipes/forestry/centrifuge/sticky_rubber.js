ServerEvents.recipes(event => {
  
  event.custom({
    "type": "forestry:centrifuge",
    "input": {"tag":"techboom:resins","count": 2},
    "products": [{"chance":1.0,"item":"thermal:rubber"}],
    "time": 30
  }).id("techboom:forestry_rubber")
})