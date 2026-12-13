ServerEvents.tags('item', event => {
  
  let electron_tubes = [
    "gtceu:vacuum_tube",
    "create:electron_tube",
    "forestry:electron_tube_silicon",
    "immersiveengineering:electron_tube"
  ]
  
  electron_tubes.forEach(tube =>{
     event.add('techboom:electron_tubes_upgrade', tube);
  })
  
})