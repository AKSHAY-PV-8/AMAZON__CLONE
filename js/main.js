import renderCards from './cards.js'
import {fetchProducts, priceRange} from './utils.js';
import {filterBrand, renderPrice, sortProduct} from './eventlisteners.js'
import { renderMobileCards } from './mobileCards.js';




window.addEventListener('load', async() => {
    const products = await fetchProducts()
    renderCards(products);
    filterBrand(products)
    renderPrice();
    sortProduct(products);
    renderMobileCards(products);
})