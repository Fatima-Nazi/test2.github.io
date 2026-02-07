let obj =[
    {
        product_image:"imagefolder/VivoG2-b.jpg",
        product_title:"Vivo G2 ",
        product_discription:" Memory:128/256GB Built-in, 4/6/8GB RAM, Display: Size	6.56 Inches   ",
        product_price:"Rs. 68,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/VivoS1Pro-b.jpg",
        product_title:"Vivo S1",
        product_discription:"Memory:128GB Built-in, 4GB RAM,Display Size	6.38 Inches ",
        product_price:"Rs. 35,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/VivoS1Pro-b.jpg",
        product_title:"Vivo S1 Pro",
        product_discription:"Memory:128GB Built-in, 8GB RAM  ,Display:Size	6.38 Inches ",
        product_price:" Rs. 39,999.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/VivoS16-b.jpg",
        product_title:"Vivo S16",
        product_discription:"Memory:128/256/512GB Built-in, 8/12GB RAM, Display Size	6.78 Inches",
        product_price:"Rs. 82,999.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"	imagefolder/VivoS16Pro-b.jpg",
        product_title:"Vivo S16 Pro",
        product_discription:"Memory:256/512GB Built-in, 8/12GB RAM,Display:Size	6.78 Inches  ",
        product_price:"Rs. 109,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/VivoT2-b.jpg",
        product_title:"Vivo T2",
        product_discription:"Memory:128/256GB Built-in, 8/12GB RAM,Display:Size	6.62 Inches ",
        product_price:"Rs. 82,999.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/VivoV15Pro-b.jpg",
        product_title:"Vivo V15 Pro",
        product_discription:"Memory:128GB Built-in, 6GB RAM,Display:Size	6.4 Inches  ",
        product_price:"Rs. 59,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/VivoS14GB-b.jpg",
        product_title:"Vivo S1",
        product_discription:"Memory:128GB Built-in, 4GB RAM  ,Display:Size	6.38 Inches  ",
        product_price:"Rs. 35,999.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/VivoS16Pro-b.jpg",
        product_title:"Vivo S16 Pro",
        product_discription:"Memory:256/512GB Built-in, 8/12GB RAM,Display:Size 6.78 Inches",
        product_price:"Rs. 109,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/VivoV23-b.jpg",
        product_title:"VivoV23",
        product_discription:"Memory:256GB Built-in, 12GB RAM ,Display:Size	6.4 Inches.",
        product_price:"Rs. 99,999.",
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