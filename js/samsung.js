let obj =[
    {
        product_image:"imagefolder/SamsungGalaxyA01-b (1).jpg",
        product_title:"Samsung Galaxy A01",
        product_discription:"Samsung Galaxy A01:6GB Built-in, 2GB RAM  ,Display:Size	5.7 Inches",
        product_price:"Rs. 15,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"	imagefolder/SamsungGalaxyA02-b.jpg",
        product_title:"Samsung Galaxy A02",
        product_discription:"Memory:32GB Built-in, 3GB RAM  ,Display:32GB Built-in, 3GB RAM ",
        product_price:"Rs. 16,699",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/SamsungGalaxyA02s-b.jpg",
        product_title:"Samsung  Galaxy A02s",
        product_discription:" Memory:32GB Built-in, 3GB RAM  ,Display:Size	6.5 Inches",
        product_price:"Rs. 18,599.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/SamsungGalaxyA04-b.jpg",
        product_title:"Samsung Galaxy A04",
        product_discription:"Display:32GB Built-in, 3GB RAM  ,Display:Size	6.5 Inches",
        product_price:" Rs. 24,999. ",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/SamsungGalaxyA01-b (1).jpg",
        product_title:"Samsung  Galaxy A01",
        product_discription:"Memory:16GB Built-in, 2GB RAM  ,Display:Size	5.7 Inches",
        product_price:"Rs. 15,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/SamsungGalaxyA04e-b.jpg",
        product_title:"Samsung Galaxy A04e",
        product_discription:"Memory:32/64/128GB Built-in, 3/4GB RAM  ,Display:Size	6.5 Inches ",
        product_price:"Rs. 33,999.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/SamsungGalaxyA04e-b.jpg",
        product_title:"Samsung  Galaxy A04s",
        product_discription:"Memory:64GB Built-in, 4GB RAM,Display:Size	6.5 Inches ",
        product_price:"Rs. 39,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"	imagefolder/SamsungGalaxyA05128GB-b.jpg",
        product_title:"Samsung Galaxy A05 ",
        product_discription:"Memory:128GB Built-in, 4GB RAM  ,Display ;Size	6.7 Inches.",
        product_price:" Rs. 29,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/SamsungGalaxyA06-b.jpg",
        product_title:"Samsung Galaxy A06",
        product_discription:"Memory:64GB Built-in, 4GB RAM,Display:Size	6.7 Inches  ",
        product_price:" Rs. 26,999.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/SamsungGalaxyA10-b.jpg",
        product_title:"Samsung Galaxy A10",
        product_discription:"Memory:32GB Built-in, 2GB RAM  ,Display:Size	6.2 Inches  ",
        product_price:"Rs. 21,999.",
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