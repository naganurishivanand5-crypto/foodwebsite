/* ===========================
   FOOD DELIVERY APP SCRIPT
=========================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("Food Delivery Loaded");

    /* ===========================
       CHECKOUT PAGE
    =========================== */

    const orderBtn = document.querySelector(".checkout-form button");

    if (orderBtn) {
        orderBtn.addEventListener("click", function (e) {
            e.preventDefault();

            alert("Order Placed Successfully!");

            window.location.href = "index.html";
        });
    }

    /* ===========================
       MENU PAGE
    =========================== */

    const restaurants = {

        pizza: `
        <div class="restaurant-card">
            <img src="images/restaurant1.jpg">
            <h2>Pizza Hub</h2>
            <p>Food : Cheese Pizza</p>
            <p>📍 Pune Camp</p>
            <p>🚴 Distance : 1.2 KM</p>
            <p>⭐ Rating : 4.5</p>
            <a href="restaurant.html?id=pizza">View Details</a>
        </div>

        <div class="restaurant-card">
            <img src="images/restaurant6.jpg">
            <h2>Italian Pizza House</h2>
            <p>Food : Veg Pizza</p>
            <p>📍 Kothrud</p>
            <p>🚴 Distance : 2 KM</p>
            <p>⭐ Rating : 4.7</p>
            <a href="restaurant.html?id=pizza">View Details</a>
        </div>
        `,

        burger: `
        <div class="restaurant-card">
            <img src="images/restaurant2.jpg">
            <h2>Burger Point</h2>
            <p>Food : Chicken Burger</p>
            <p>📍 Pune Station</p>
            <p>🚴 Distance : 2 KM</p>
            <p>⭐ Rating : 4.7</p>
            <a href="restaurant.html?id=burger">View Details</a>
        </div>
        `,

        biryani: `
        <div class="restaurant-card">
            <img src="images/restaurant3.jpg">
            <h2>Biryani King</h2>
            <p>Food : Chicken Biryani</p>
            <p>📍 Kothrud</p>
            <p>🚴 Distance : 2.5 KM</p>
            <p>⭐ Rating : 4.3</p>
            <a href="restaurant.html?id=biryani">View Details</a>
        </div>
        `,

        dosa: `
        <div class="restaurant-card">
            <img src="images/restaurant4.jpg">
            <h2>Dosa Palace</h2>
            <p>Food : Masala Dosa</p>
            <p>📍 FC Road</p>
            <p>🚴 Distance : 3.1 KM</p>
            <p>⭐ Rating : 4.2</p>
            <a href="restaurant.html?id=dosa">View Details</a>
        </div>
        `

    };

    const params = new URLSearchParams(window.location.search);

    const category = params.get("category");

    const restaurantContainer =
    document.getElementById("restaurantContainer");

if (restaurantContainer) {

    /* Show selected category */

    if (category && restaurants[category]) {

        restaurantContainer.innerHTML =
            restaurants[category];

    }

    /* Show all restaurants when no category selected */

    else {

        restaurantContainer.innerHTML =

            restaurants.pizza +

            restaurants.burger +

            restaurants.biryani +

            restaurants.dosa;

    }

}

    /* ===========================
       RESTAURANT DETAILS PAGE
    =========================== */

    const restaurantData = {

        pizza: {
            name: "Pizza Hub",
            image: "images/restaurant1.jpg",
            location: "📍 Pune Camp",
            rating: "⭐ 4.5",
            distance: "🚴 1.2 KM",
            time: "⏱ 20 mins"
        },

        burger: {
            name: "Burger Point",
            image: "images/restaurant2.jpg",
            location: "📍 Pune Station",
            rating: "⭐ 4.7",
            distance: "🚴 2 KM",
            time: "⏱ 25 mins"
        },

        biryani: {
            name: "Biryani King",
            image: "images/restaurant3.jpg",
            location: "📍 Kothrud",
            rating: "⭐ 4.3",
            distance: "🚴 2.5 KM",
            time: "⏱ 30 mins"
        },

        dosa: {
            name: "Dosa Palace",
            image: "images/restaurant4.jpg",
            location: "📍 FC Road",
            rating: "⭐ 4.2",
            distance: "🚴 3.1 KM",
            time: "⏱ 35 mins"
        }

    };

    const restaurantId = params.get("id");

    if (restaurantId && restaurantData[restaurantId]) {

        const data = restaurantData[restaurantId];

        const restaurantName =
            document.getElementById("restaurantName");

        const restaurantImage =
            document.getElementById("restaurantImage");

        const restaurantLocation =
            document.getElementById("restaurantLocation");

        const restaurantRating =
            document.getElementById("restaurantRating");

        const restaurantDistance =
            document.getElementById("restaurantDistance");

        const restaurantTime =
            document.getElementById("restaurantTime");

        if (restaurantName)
            restaurantName.innerText = data.name;

        if (restaurantImage)
            restaurantImage.src = data.image;

        if (restaurantLocation)
            restaurantLocation.innerText = data.location;

        if (restaurantRating)
            restaurantRating.innerText = data.rating;

        if (restaurantDistance)
            restaurantDistance.innerText = data.distance;

        if (restaurantTime)
            restaurantTime.innerText = data.time;
    }

});


/* ===========================
   CART
=========================== */

let cart = [];

function addToCart(name) {

    cart.push(name);

    const cartCount =
        document.getElementById("cart-count");

    if (cartCount) {
        cartCount.innerText = cart.length;
    }

    alert(name + " added to cart");
}


/* ===========================
   LOCATION
=========================== */

function getLocation() {

    const locationInput =
        document.getElementById("location");

    if (!locationInput) return;

    locationInput.value =
        "Detecting your location...";

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(

            function () {

                locationInput.value =
                    "Location Detected Successfully";

            },

            function () {

                locationInput.value =
                    "Unable to detect location";

            }

        );
    }
}