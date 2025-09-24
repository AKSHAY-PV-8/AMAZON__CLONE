

const createHTMLcard = (product) =>{

    return `
    <div class="product " brand=${product.brand}>
        <div class="product-base">
            <div class="product-wrap">
                <div class="image">
                    <span class="image-base">
                        <div class="image-wrap">
                            <img class="s-image" src=${product.image} srcset=${product.imageSet} alt=${product.name} aria-hidden="true" data-image-index="1" data-image-load="" data-image-latency="s-product-image" data-image-source-density="1">
                        </div>
                    </span>
                </div>
                <div class="details">
                    <div class="name">
                        <span>${product.name}</span>
                    </div>
                    <div class="rating">
                        <div class="stars"> 
                            <span class="star-4"></span>
                            <i class="down-arrow"></i>
                            <p>${product.reviews}</p>
                        </div>
                        <p class="brag">${product.brag}</p>
                    </div>
                   ${product.availability ? 
                    `<div class="price">
                        <div class="price-flex">
                            <span class="price-i">₹</span>
                            <h2>${product.amount}</h2>
                            <p>M.R.P: </p>
                            <p class="cross">${product.crossamount}</p>
                            <span>(${product.percentage}</span>
                            <span style="margin-left: 0;">off)</span>
                        </div>
                    </div>
                    <div class="prime">
                        
                        <div class="del-class">
                            <p>
                                <span class="small">FREE delivery </span>
                                <span class="big">Thu, 17 Jul </span>
                            </p>
                            <p>
                                <span class="snall">Or fastest delivery </span>
                                <span class="big">Tomorrow by 12 pm  </span>
                            </p>
                        </div>
                    </div>          
                    <div class="add" style=" margin-top: 4px;">
                        <button>Add to cart</button>
                    </div>`
                     : 
                    `<div class="more">
                        <p>Currently unavailable</p>
                    </div>
                    <div class="see-option">
                        <button>See option</button>
                    </div>`}
                </div>
            </div>
        </div>
    </div>` 
}


const renderCards = (products) => {
const container = document.getElementById("product-container");
container.innerHTML = "";

    products.forEach(product => {
        container.innerHTML += createHTMLcard(product)
    })
}


export default renderCards