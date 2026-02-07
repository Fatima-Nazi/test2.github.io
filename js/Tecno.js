let obj =[
    {
        product_image:"	imagefolder/TecnoCamon16SE-b.jpg",
        product_title:"Tecno Camon 16",
        product_discription:"Memory:128GB Built-in, 8GB RAM ,Display:Size	6.9 Inches  ",
        product_price:"Rs. 33,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"	imagefolder/TecnoCamon17-b.jpg",
        product_title:"Tecno Camon 17",
        product_discription:"Memory:128GB Built-in, 6GB RAM ,Display:Size	6.6 Inches",
        product_price:"Rs. 24,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/TecnoCamon17Pro-b.jpg",
        product_title:"Tecno Camon 17",
        product_discription:"Memory:128GB Built-in, 8GB RAM ,Display:Size	6.8 Inches  ",
        product_price:"Rs. 34,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"	imagefolder/TecnoCamon18T-b.jpg",
        product_title:"Tecno Camon 18 ",
        product_discription:"Memory:256GB Built-in, 8GB RAM,Display:Size	6.7 Inches ",
        product_price:"Rs. 74,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"	imagefolder/TecnoCamon16SE-b.jpg",
        product_title:"Tecno Camon 16",
        product_discription:"Memory:128GB Built-in, 6GB RAM  ,Display:Size	6.8 Inches  ",
        product_price:"Rs. 44,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/TecnoCamon19Pro-b.jpg",
        product_title:"Tecno  Camon 19",
        product_discription:"Memory:128GB Built-in, 8GB RAM  ,Display:Size	6.8 Inches ",
        product_price:"Rs. 49,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/TecnoSpark20256GB-b.jpg",
        product_title:"Tecno Spark 20",
        product_discription:"Memory:256GB Built-in, 8GB RAM,Display:Size	6.6 Inches  ",
        product_price:"Rs. 34,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/TecnoCamon20Premier-b.jpg",
        product_title:"Tecno Camon 20",
        product_discription:"Memory:512GB Built-in, 8GB RAM,Display:Size 6.67 Inches ",
        product_price:"Rs. 124,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/TecnoSpark10Pro-b.jpg",
        product_title:"Tecno Spark 10",
        product_discription:"Memory:128GB Built-in, 8GB RAM ,Display:Size	6.8 Inches  ",
        product_price:" Rs. 37,999",
        buy_button:"Add to card",
        
    },
    {
        product_image:"imagefolder/TecnoCamon30s-b.jpg",
        product_title:"Tecno Camon 30s",
        product_discription:"Memory:256GB Built-in, 8GB RAM,Display:Size	6.78 Inches  ",
        product_price:"$29.99",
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