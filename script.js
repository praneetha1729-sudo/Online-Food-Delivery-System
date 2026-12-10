
async function loadRestaurants() {

    try {

        const response = await fetch("./restaurants.json");

        console.log("Response:", response);

        if (!response.ok) {
            throw new Error("JSON file not found");
        }

        const restaurants = await response.json();

        const restaurantList =
            document.getElementById("restaurantList");

        restaurantList.innerHTML = "";

        restaurants.forEach(restaurant => {

            restaurantList.innerHTML += `
                <div class="restaurant">
                    <h3>${restaurant.name}</h3>
                    <p>Food Category: ${restaurant.category}</p>
                    <p>Location: ${restaurant.location}</p>
                </div>
            `;

        });

    }

    catch (error) {

        console.log("Error:", error);

        document.getElementById("restaurantList").innerHTML =
            "<p style='color:red;'>Unable to load restaurant details. Please check the JSON file.</p>";

    }

}

