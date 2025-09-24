const mobileCardsTemplate = (product) => {
    let cardData = "";
    const { image, name } = product;
    return `
    <div class="card" >
        <div class="each-m">
            <div class="card-base">
                <div class="each-one-m">
                    <div class="similar">
                        <div class="similar-base">
                            <img alt="More like this" src="assets/img/similar.svg" class="s-image" height="24px" width="24px">
                        </div>
                    </div>
                    <div class="image-m">
                        <div class="image-base">                        
                            <span class="span-image-m">
                                <div class="image1-m">
                                    <img class="s-image" src=${product.image} srcset=${product.imageSet}>
                                </div>
                            </span>
                        </div>
                    </div>
                    <div class="details-m">
                        <div class="details-base">
                            <div class="name-m">
                                <span>${product.name}</span>
                            </div>
                            <div class="rating-m">
                                <div class="stars-m">
                                    <span>4.5</span>
                                    <i class="star-4"></i>
                                    <p>(4.2K)</p>
                                </div>
                                    <p class="brag-m" style="transform: translateY(0px);">5K+ bought in past month
                                    </p>
                            </div>
                            ${product.availability ? `<div class="offer-m" style="position: relative; top: -4.5px;">
                                        <span class="limited-m">
                                            Limited time deal
                                        </span>
                                    </div>

                                    <div class="price-m" style="padding-top: 2px; font-family: none !important">
                                        <div class="price-flex-m" style=" transform: translateY(-1.5px);">
                                            <span class="price-i-m"
                                                style="transform: translateY(-3px);">₹</span>

                                            <h2>59,999</h2>
                                            <p style="font-size: 12px;">M.R.P: </p>
                                            <p class="cross-m"> ₹69,900</p>
                                            <span>(14% off)</span>

                                            
                                        </div>
                                        <p style="font-size: 12px; font-family:'small'!important;font-weight: 500; color: #6f7373; position: relative; top: 1px; ">Save extra with No Cost EMI </p>
                                    </div>
                                    <div class="prime-m" style="margin-top: 4px;">

                                        <p style="margin-bottom: 4px;">
                                            <span class="small">FREE delivery </span>
                                            <span class="big">15 - 18 Jul </span>
                                        </p>
                                        

                                    </div>

                                    <div class="more-m-e" style="font-family: 'regular' !important;position: relative; top: -7px;">
                                        <p>Exclusively for Prime Members</p>
                                    </div>
                                    <div class="see-option-m" style="position: relative; top: -9px; padding-bottom: 4px; padding-top: 4px;">
                                        <button>See options</button>
                                    </div>` : 
                                    `<div class="more-m" style="font-weight: 100 !important;">
                                        <p>Currently unavailable</p>
                                    </div>
                                    <div class="see-option-m">
                                        <button>See options</button>
                                    </div>`
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
    </div>`
}

const renderMobileCards = (products) => {
    const container = document.getElementById("mobile-card-container");
    container.innerHTML = "";
    
    products.forEach(product => {
        container.innerHTML += mobileCardsTemplate(product) 
    })

    
}

export {
    renderMobileCards
}