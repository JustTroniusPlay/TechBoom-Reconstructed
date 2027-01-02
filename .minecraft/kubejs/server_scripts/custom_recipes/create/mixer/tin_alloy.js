ServerEvents.recipes(event => {

    event.recipes.create.mixing(
        Item.of('gtceu:tin_alloy_ingot', 2),
        [
        '#forge:ingots/tin',
        '#forge:ingots/iron'
        ]
    ).heated()

})