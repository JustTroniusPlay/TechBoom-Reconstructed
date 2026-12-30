ServerEvents.recipes(event => {

    const gun = Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"immersive_armorer:revolver",HasBulletInBarrel:1b}').strongNBT();
    const part = Item.of('tconstruct:large_plate', '{Material:"tconstruct:treated_wood"}').strongNBT()

    event.custom(
        {
            "type":"immersiveengineering:blueprint",
            "category":"bullet",
            "inputs":
                [
                  {"tag":"forge:plates/steel"},
                  {
                    "base_ingredient":              {"tag":"forge:foils/electrum"},
        "count": 2
                  },
                  {
                    "base_ingredient": part,
        "count": 2
                  },
                  {"item":"immersiveengineering:revolver"},
                  {
                    "base_ingredient":              {"tag":"forge:screws/electrum"},
        "count": 2
                  },
                  {"item":"immersiveengineering:speedloader"}
                ],
            "result": gun
        }
    )
})