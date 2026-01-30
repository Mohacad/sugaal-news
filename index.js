const news = [
    {
      title: "Madaxweynaha oo khudbad jeediyay",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtNsMjPl7ozTbenfC7sC1D_K_oiij04p5waKKDlqhpyCtPwo9CxoIAJdKwzmQ1tPxMSDqFZbHd5SMryRaLMm1af29Su4W_vAK4pqTn0UuJGQ&s=10",
      description: "Madaxweynaha Soomaaliya ayaa maanta ka hadlay arrimo muhiim ah..."
    },
    {
      title: "Qiimaha Dollarka oo hoos u dhacay",
      image: "https://images.unsplash.com/photo-1636115734305-aac2f83cd8d4?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZG9sbGFyfGVufDB8fDB8fHww",
      description: "Suuqyada Muqdisho ayaa maanta laga dareemay hoos u dhac..."
    },
    {
      title: "Xulka Qaranka oo guul gaaray",
      image: "https://ichef.bbci.co.uk/ace/ws/640/cpsprodpb/E7B3/production/_108751395_1201b895-8897-4bf1-b954-2c1aed9f7e51.jpg.webp",
      description: "Xulka kubadda cagta Soomaaliya ayaa guul ka gaaray..."
    }
  ];
  
  const container = document.getElementById("news-container");
  
  news.forEach(item => {
    container.innerHTML += `
      <div class="article">
        <img src="${item.image}">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <button>Akhriso Faahfaahin</button>
      </div>
    `;
  });