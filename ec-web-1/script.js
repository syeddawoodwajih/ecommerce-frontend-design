
    const products = [
      {
        title: "T-shirts with multiple colors, for men",
        price: "$10.30",
        image: "./assets/greyshirt.jpg"
      },
      {
        title: "Winter Jacket",
        price: "$45.00",
        image: "./assets/hoddie.jpg"
      },
      {
        title: "Blue Suit",
        price: "$120.00",
        image: "./assets/coat.jpg"
      },
      {
        title: "Leather Wallet",
        price: "$34.00",
        image: "./assets/2.jpg"
      },
      {
        title: "Backpack",
        price: "$29.00",
        image: "./assets/bag.jpg"
      },
       {
        title: "Canon camera black, 100x zoom",
        price: "$9.99",
        image: "./assets/6.jpg"
      },
      {
        title: "Headset for gaming with mic",
        price: "$8.99",
        image: "./assets/3.jpg"
      },
      {
        title: "Smartwatch silver color modern",
        price: "$10.30",
        image: "./assets/8.jpg"
      },
      {
        title: "Blue wallet for men leather metarfial",
        price: "$34.00",
        image: "./assets/wallet.jpg"
      },
      {
        title: "Backpack",
        price: "$80.95",
        image: "./assets/10.jpg"
      }
    ];

    const grid = document.getElementById("recommendedGrid");

    products.forEach(product => {
      grid.innerHTML += `
        <div class="recommended-card">
          <img src="${product.image}">
          <div class="price">${product.price}</div>
          <p>${product.title}</p>
        </div>
      `;
    });

    // Countdown Timer

    let totalSeconds = 4 * 24 * 60 * 60;

    function updateTimer() {

      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      document.getElementById("days").innerText = days;
      document.getElementById("hours").innerText = hours;
      document.getElementById("minutes").innerText = minutes;
      document.getElementById("seconds").innerText = seconds;

      if (totalSeconds > 0) {
        totalSeconds--;
      }
    }

    setInterval(updateTimer, 1000);