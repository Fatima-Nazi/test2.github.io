let obj =[
    {
        product_image:"imagefolder/OppoA15G-b (1).jpg",
        product_title:"Oppo A1 5G",
        product_discription:"Memory:256GB Built-in, 8/12GB RAM  , Display Size	6.72 Inches  ",
        product_price:" Rs. 84,999.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/OppoA11k-b.jpg",
        product_title:"Oppo A11k",
        product_discription:"Memory:32GB Built-in, 2GB RAM, Display: Size	6.2 Inches    ",
        product_price:" Rs. 17,999.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/OppoA12-b.jpg	",
        product_title:"Oppo A12",
        product_discription:"Memory:64GB Built-in, 4GB RAM ,Display:Size	6.22 Inches",
        product_price:"Rs. 25,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/OppoA12e-b.jpg",
        product_title:"Oppo A12e",
        product_discription:"Memory:64GB Built-in, 3GB RAM, Display:Size	6.2 Inches   ",
        product_price:"Rs. 19,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/OppoA15-b (1).jpg",
        product_title:"Oppo A15",
        product_discription:"Memory:32GB Built-in, 2GB RAM , Display: Size	6.5 Inches ",
        product_price:" Rs. 22,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/OppoA16-b.jpg",
        product_title:"Oppo A16",
        product_discription:"Memory:32GB Built-in, 3GB RAM,Display:Size	6.52 Inches ",
        product_price:"Rs. 49,999.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/OppoA16e-b.jpg",
        product_title:"Oppo A16e",
        product_discription:"Memory:64GB Built-in, 4GB RAM  , Display Size	6.52 Inches ",
        product_price:"Rs. 39,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/OppoA15-b (1).jpg",
        product_title:"Oppo A15",
        product_discription:"Memory:32GB Built-in, 2GB RAM , Display:Size	6.5 Inches ",
        product_price:" Rs. 22,999.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/OppoA17-b.jpg",
        product_title:"Oppo A17",
        product_discription:"Memory:64GB Built-in, 4GB RAM,Display:Size	6.56 Inches",
        product_price:" Rs. 36,999.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/OppoA2-b.jpg",
        product_title:"Oppo A2",
        product_discription:"Memory:256/512GB Built-in, 12GB RAM, Display Size	6.72 Inches  ",
        product_price:"Rs. 78,999",
        buy_button:"Add to card",
        
    }
   
]


for(let a = 0; a< obj.length; a++)
{
    document.getElementById("card").innerHTML +=`
    <div class="product-card">
          <img src="${obj[a].product_image}" alt="Product Image" class="product-image">
          <h2 class="product-title">${obj[a].product_title}</h2>
          <p class="product-description">${obj[a].product_discription}</p>
          <p class="product-price">${obj[a].product_price}</p>
          <button class="buy-button">${obj[a].buy_button}</button>
      </div>
    
    
    `
}
