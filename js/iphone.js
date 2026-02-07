let obj =[
    {
        product_image:"imagefolder/AppleiPhone11-b.jpg",
        product_title:"iPhone 11",
        product_discription:"Memory: 64/256/512GB Built-in, 4GB RAM, Display:6.1 Inches  ",
        product_price:"Rs. 144,899",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/AppleiPhone12ProMax-b.jpg",
        product_title:"iPhone 12 Pro",
        product_discription:"Memory: 128/256/512GB Built-in, 6GB RAM, Display, Size	6.1 Inches  ",
        product_price:"Rs. 220,899.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/AppleiPhone13ProMax-b.jpg",
        product_title:"iPhone 13 Pro ",
        product_discription:"Memory: 128/256/512GB Built-in, 6GB RAM, Display:Size	6.1 Inches",
        product_price:"$29.99",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/AppleiPhone12ProMax-b.jpg",
        product_title:"iPhone 12 Max",
        product_discription:"Memory	Built-i 128GB Built-in, 6GB RAM Display Size	6.1 Inches    ",
        product_price:"Rs. 178,999.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"	imagefolder/AppleiPhone11-b.jpg",
        product_title:" iPhone 11 Pro ",
        product_discription:"Memory: 64/256/512GB Built-in, Display: Size	6.5 Inches",
        product_price:"Rs. 226,599",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/AppleiPhone15-b.jpg",
        product_title:"iPhone 15 Pro",
        product_discription:"Memory:128GB Built-in, 8GB RAM, Display:Size	6.1 Inches  ",
        product_price:"Rs. 419,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/AppleiPhone14Plus-b (1).jpg	",
        product_title:"iPhone 14 Plus",
        product_discription:"Memory: 128/256/512GB Built-in, 4GB RAM, Display, Size	6.7 Inches  ",
        product_price:"Rs. 422,999.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"https://www.whatmobile.com.pk/admin/images/Apple/AppleiPhoneSE2020-b.jpg",
        product_title:"iPhone SE 2020",
        product_discription:"Memory: 64/128/256GB Built-in, 3GB RAM, Display: Size	4.7 Inches ",
        product_price:" Rs. 92,499.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/AppleiPhone15-b.jpg	",
        product_title:"iPhone 15",
        product_discription:"Memory:128GB Built-in, 6GB RAM,Display:Size	6.1 Inches",
        product_price:" Rs. 344,999.",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/AppleiPhone14Plus-b (1).jpg",
        product_title:"iPhone 14 Pro",
        product_discription:"Memory:/256/512GB 1TB, Built-in, 6GB RAM,Display:Size	6.7 Inches",
        product_price:" Rs. 565,999",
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

