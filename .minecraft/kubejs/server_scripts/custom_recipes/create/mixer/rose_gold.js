ServerEvents.recipes(event => {

    event.recipes.create.mixing(
        Item.of('gtceu:rose_gold_ingot', 2),
        [
        Item.of('#forge:ingots/copper', 3),
        '#forge:ingots/gold'
        ]
    ).heated()

})