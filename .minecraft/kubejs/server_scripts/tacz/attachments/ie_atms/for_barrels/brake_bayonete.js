ServerEvents.recipes(event => {
  
  const attachment = Item.of('tacz:attachment', '{AttachmentId:"immersive_armorer:bayonet_revolver"}').strongNBT()
  
  event.custom({
    "type":"immersiveengineering:blueprint",
    "category":"bullet",
    "inputs":
      [
         {"item":"immersiveengineering:dust_hop_graphite"},
         {"tag":"forge:rings/electrum"},
         {"item":"immersiveengineering:toolupgrade_revolver_bayonet"}
      ],
      "result": attachment
  })
})