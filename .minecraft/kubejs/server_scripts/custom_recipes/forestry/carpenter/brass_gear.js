ServerEvents.recipes(event => {

    event.custom({
            type: "forestry:carpenter",
            box: [{"item":"railcraft:bushing_gear"}],
            liquid: {
                Amount: 500,
                FluidName: 'forestry:seed_oil'
            },
            recipe: {
                type: "minecraft:crafting_shaped",
                category: "misc",
                key: {
                  "#": {item: "railcraft:rebar"},
                  "$": {tag: "forge:plates/brass" },
                  "%": {tag: "forge:slag"}
                },
                pattern: [
                "#$#",
                "$%$",
                "#$#"
                ],
                result: {
                count:1,
                item: "railcraft:brass_gear"
                },
                show_notification: true
            },
            time: 40
        });
})