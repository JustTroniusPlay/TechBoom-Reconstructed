ServerEvents.recipes(event => {

    event.recipes.create.mixing('create:andesite_alloy', [['minecraft:andesite', 'gtceu:andesite_dust'],['minecraft:iron_nugget', 'create:zinc_nugget']], ).heated()
})