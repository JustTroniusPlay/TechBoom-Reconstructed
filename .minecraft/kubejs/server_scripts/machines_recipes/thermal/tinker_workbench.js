ServerEvents.recipes(event => {

    event.replaceInput({id: "thermal:tinker_bench"},
        "#minecraft:planks",
        "#forge:treated_wood"
    )
    event.replaceInput({id: "thermal:tinker_bench"},
        "thermal:rf_coil",
        "thermal:charge_bench"
    )
    event.replaceInput({id: "thermal:tinker_bench"},
        "minecraft:iron_ingot",
        "thermal:steel_plate"
    )
    event.replaceInput({id: "thermal:tinker_bench"},
        "#forge:glass",
        "thermal:obsidian_glass"
    )
})