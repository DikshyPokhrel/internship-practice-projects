const allHotels = {  
  kathmandu: [
    { name: "Kathmandu Palace", price: 5500, image: "images/kathmandu1.jfif" },
    { name: "Kathmandu Comfort Inn", price: 4500, image: "images/kathmandu2.jfif" }
  ],
  nyc: [
    { name: "NYC Grand Hotel", price: 10000, image: "images/nyc1.jfif" },
    { name: "NYC Downtown Suites", price: 14000, image: "images/nyc2.jfif" }
  ],
  delhi: [
    { name: "Delhi Comfort Stay", price: 5000, image: "images/delhi1.jfif" },
    { name: "Delhi Royal Residency", price: 7500, image: "images/delhi2.jfif" }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('hotel-search-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const destination = document.getElementById('destination').value;
      const roomType = document.getElementById('room-type').value;
      const checkinDate = document.getElementById('checkin-date').value;
      const checkoutDate = document.getElementById('checkout-date').value;
      const people = document.getElementById('people').value;
      
      if (!destination || !roomType || !checkinDate || !checkoutDate || !people) {
        alert("Please fill in all fields.");
        return;
      }

      const searchData = { destination, roomType, checkinDate, checkoutDate, people };
      localStorage.setItem('searchData', JSON.stringify(searchData));
      window.location.href = "result.html";
    });
  }

  if (window.location.pathname.endsWith('result.html')) {
    const data = JSON.parse(localStorage.getItem('searchData'));
    const container = document.querySelector('.result-container');
    if (!data) {
      if (container) container.innerHTML = "<h2>No search data found. Please go back and search again.</h2>";
    } else {
      const destination = data.destination;
      const hotels = allHotels[destination];
      if (!hotels) {
        if (container) container.innerHTML = `<h2>No hotels available for destination: ${destination}</h2>`;
      } else if (container) {
        container.innerHTML = `
          <h1 class="hotel-heading">Available Hotels in ${destination.charAt(0).toUpperCase() + destination.slice(1)}</h1>
          <div class="hotels-grid">
            ${hotels.map(hotel => `
              <div class="hotel-card">
                <img src="${hotel.image}" alt="${hotel.name}" />
                <div class="hotel-info">
                  <h3>${hotel.name}</h3>
                  <p>Price: NPR ${hotel.price}/night</p>
                  <button class="login-btn" onclick="bookHotel('${hotel.name}', '${destination}', ${hotel.price})">Book Now</button>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      }
    }
  }

  if (window.location.pathname.endsWith('confirm.html')) {
    const hotel = JSON.parse(localStorage.getItem('selectedHotel'));
    const searchData = JSON.parse(localStorage.getItem('searchData'));
    const hotelInfoDiv = document.getElementById('hotel-info');
    const summaryDiv = document.getElementById('booking-summary-text');

    if (!hotel || !searchData) {
      if (hotelInfoDiv) hotelInfoDiv.innerHTML = "<p>⚠️ No booking data found. Please go back and choose a hotel.</p>";
      if (summaryDiv) summaryDiv.textContent = "";
      const payBtn = document.getElementById('pay-now-btn');
      if (payBtn) payBtn.disabled = true;
      return;
    }

    const checkin = new Date(searchData.checkinDate);
    const checkout = new Date(searchData.checkoutDate);
    let nights = Math.ceil((checkout - checkin) / (1000 * 60 * 60 * 24));
    if (nights < 1) nights = 1;

    const totalPrice = hotel.price * nights;

    if (hotelInfoDiv) {
      hotelInfoDiv.innerHTML = `
        <img src="${hotel.image}" alt="${hotel.name} photo" />
        <h3>${hotel.name}</h3>
        <p>Price per night: NPR ${hotel.price}</p>
        <p>Room type: ${searchData.roomType || 'Standard'}</p>
      `;
    }

    if (summaryDiv) {
      summaryDiv.innerHTML = `
        Check-in: ${searchData.checkinDate} <br/>
        Check-out: ${searchData.checkoutDate} <br/>
        Nights: ${nights} <br/>
        <strong>Total Price: NPR ${totalPrice}</strong>
      `;
    }

    const confirmForm = document.getElementById('confirm-form');
    if (confirmForm) {
      confirmForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const paymentMsg = document.getElementById('payment-message');
        if (paymentMsg) paymentMsg.textContent = "✅ Booking confirmed! Thank you for your payment.";
        this.reset();
      });
    }
  }

  const slides = document.querySelectorAll('.slide');
  if (slides.length > 0) {
    let currentSlide = 0;

    window.showSlide = function(index) {
      slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) slide.classList.add('active');
      });
    };

    window.nextSlide = function() {
      currentSlide = (currentSlide + 1) % slides.length;
      window.showSlide(currentSlide);
    };

    window.prevSlide = function() {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      window.showSlide(currentSlide);
    };

    window.showSlide(currentSlide);

    setInterval(window.nextSlide, 7000);
  }
});

function bookHotel(name, destination, price) {
  const hotel = allHotels[destination]?.find(h => h.name === name);
  const hotelData = {
    name,
    destination,
    price,
    image: hotel?.image || '' 
  };
  localStorage.setItem('selectedHotel', JSON.stringify(hotelData));
  window.location.href = 'confirm.html';
}


    function openModal() {
      document.getElementById('bookingModal').style.display = 'flex';
    }

    function closeModal() {
      document.getElementById('bookingModal').style.display = 'none';
    }

    window.onclick = function(event) {
      const modal = document.getElementById('bookingModal');
      if (event.target === modal) {
        modal.style.display = 'none';
      }
    };
