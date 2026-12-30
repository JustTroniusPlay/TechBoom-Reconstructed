ServerEvents.recipes(event => {
  
  let bitumens = 
  [
    "immersivepetroleum:bitumen",
    "thermal:bitumen"
  ]
  bitumens.forEach(bitumen =>{
    event.replaceInput({input: bitumen}, bitumen, '#forge:bitumen')
  })
  
})