import renderCards from "./cards.js";

const fetchProducts = async () => {
    try{
        const response = await fetch("/product.json");
        const data = await response.json();
        console.log("products data fetch successfully");
        return data.products;
    }catch (error){
        console.log("error in fetching json data", error);
    }
}

const priceRange = async () => {
    try{
        const minPrice = 1350;
        const maxPrice = 71700;

        const sliderMinPrice = parseInt(document.querySelector(".range-s").value);
        const sliderMaxPrice = parseInt(document.querySelector(".range-l").value);

        const firstPrice = Math.round(minPrice + (sliderMinPrice / 150) * (maxPrice - minPrice))
        const secondPrice = Math.round(minPrice + (sliderMaxPrice / 150) * (maxPrice - minPrice))

        console.log("first-price",firstPrice);
        console.log("first-price",secondPrice);


        document.querySelector(".writing").innerHTML = `₹${firstPrice} – ₹${secondPrice}`
        
    }catch(error){
        console.log("Erron in price range", error)
    }
}

const bestSelling = (products) => {

    const checkBoxes = document.querySelectorAll(".brands input[type = 'checkbox']");
    let checked = Array.from(checkBoxes).filter(cb => cb.checked).map(cb => cb.id);

    try{
        if(checked.length !== 0){
            let product = products.filter(p => checked.includes(p.brand));
            renderCards(product)
        }else{
            renderCards(products)
        }
    }catch(error){
        console.log("ERROR IN BEST-SELLING SORT", error);
    }

}

const lowToHigh = (products) => {
    try{
        const checkBoxes = document.querySelectorAll(".brands input[type = 'checkbox']")
        let checked = Array.from(checkBoxes).filter(cb => cb.checked).map(cb => cb.id);
        let sorted

        if(checked.length !== 0){
            let checkedProducts = products.filter(p => checked.includes(p.brand));
            console.log(checkedProducts)
            sorted = [...checkedProducts].sort((a,b) => parseInt(a.amount ?.replace(/,/g, "") || 0) - parseInt(b.amount?.replace(/,/g, ""))) ;
        }else{
            sorted = [...products].sort((a,b) => parseInt(a.amount ?.replace(/,/g, "") || 0) - parseInt(b.amount?.replace(/,/g, ""))) ;
        } 
        console.log(sorted)
        renderCards(sorted)
                                                 
    }catch(error){
        console.log("EROOR IN LOW-TO-HIGH SORT",error)
    }

}

const highToLow = (products) => {
    const checkBoxes = document.querySelectorAll(".brands input[type = 'checkbox']");
    let checked = Array.from(checkBoxes).filter(cb => cb.checked).map(cb => cb.id);
    let sorted
    try{
        if(checked.length !== 0){
            let checkeProducts = products.filter(p => checked.includes(p.brand));
            sorted = [...checkeProducts].sort((a,b) => parseInt(b.amount ?.replace(/,/g, "") || 0 ) - parseInt(a.amount ?.replace(/,/g, "")) || 0);
            renderCards(sorted)
        }else{
            sorted = [...products].sort((a,b) => parseInt(b.amount ?.replace(/,/g, "") || 0 ) - parseInt(a.amount ?.replace(/,/g, "")) || 0);
            renderCards(sorted);
        }
    }catch(error){
        console.log("ERROR IN HIGH-TO-LOW SORT",error);
    }

}

export {
    fetchProducts,
    priceRange,
    lowToHigh,
    bestSelling,
    highToLow
}