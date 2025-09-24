import renderCards from "./cards.js"
import { bestSelling, highToLow, lowToHigh, priceRange } from "./utils.js";

const filterBrand = (products) => {

    const checkBoxes = document.querySelectorAll(".brands input[type = 'checkbox']")
    const container = document.getElementById("product-container");

    checkBoxes.forEach(checkBox => {
        checkBox.addEventListener('change',() =>{
            const selectBrands = Array.from(checkBoxes).filter(cb => cb.checked).map(cb =>cb.id)
            
            if(selectBrands.length === 0){
                renderCards(products)
            }else{
                const filterProducts = products.filter(p => selectBrands.includes(p.brand))
                container.innerHTML = "";
                renderCards(filterProducts)
            }
        })
    })
}

const renderPrice = () =>{
    priceRange();
    const minSlide = document.querySelector(".range-s");
    const maxSlide = document.querySelector(".range-l");

    minSlide.addEventListener("input", priceRange)
    maxSlide.addEventListener("input", priceRange)
}

const sortProduct = (products) => {
    const selected = document.getElementById("Bestselling");

    selected.addEventListener("change",() =>{

    let option = selected.value;
    console.log(option);

    switch(option){
        case "best-selling": bestSelling(products);
        break;
        case "low-to-high" : lowToHigh(products);
        break;
        case "high-to-low" : highToLow(products);
        break;
        default:
            "no sort is applied";
        }
    });

}


export{
    filterBrand,
    renderPrice,
    sortProduct
}