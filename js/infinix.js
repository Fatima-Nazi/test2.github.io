let obj =[
    {
        product_image:"	imagefolder/InfinixGT10Pro-b.jpg",
        product_title:"Infinix  GT 10",
        product_discription:"Memory:256GB Built-in, 8GB RAM,Display:Size 6.67 Inches",
        product_price:"Rs. 79,999.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/InfinixGT20Pro-b.jpg",
        product_title:"Infinix GT 20",
        product_discription:"Memory:256GB Built-in, 12GB RAM,Display:Size 6.8 Inches  ",
        product_price:"Rs. 99,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/InfinixHot10i-b.jpg",
        product_title:"Infinix Hot 1",
        product_discription:"Memory:64GB Built-in, 4GB RAM.Display:Size	6.8 Inches ",
        product_price:" Rs. 20,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"	imagefolder/InfinixHot10-b.jpg",
        product_title:"Infinix Hot 10",
        product_discription:"Memory:32GB Built-in, 2GB RAM ,Display:Size 6.82 Inches ",
        product_price:" Rs. 15,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/InfinixHot10i-b.jpg",
        product_title:"Infinix  Hot 10i",
        product_discription:"Memory:128GB Built-in, 4GB RAM .DisplaySize 6.5 Inches  ",
        product_price:"$29.99",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/InfinixHot11S-b.jpg",
        product_title:"Infinix Hot 11",
        product_discription:"Memory:64GB Built-in, 4GB RAM ,Display:Size 6.82 Inches ",
        product_price:" Rs. 39,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/InfinixHot11Play-b.jpg",
        product_title:"Infinix Hot 11S",
        product_discription:"Memory:128GB Built-in, 4GB RAM,Display:Size	6.78 Inches  ",
        product_price:"Rs. 25,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/InfinixHot12Play-b.jpg",
        product_title:"Infinix Hot 12",
        product_discription:"Memory:64GB Built-in, 4GB RAM,Display:Size	6.82 Inches ",
        product_price:" Rs. 35,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/InfinixHot20i-b.jpg",
        product_title:"Infinix  Hot 20i",
        product_discription:"Memory:64/128GB Built-in, 3/4GB RAM  ,Display:Size	6.6 Inches  ",
        product_price:"Rs. 37,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/InfinixHot20s-b.jpg",
        product_title:"Infinix  Hot 20s",
        product_discription:"Memory:128GB Built-in, 8GB RAM ,Display:Size 6.78 Inches ",
        product_price:"Rs. 34,999",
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