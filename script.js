// ==========================================================
// SIMPLE JAVASCRIPT FOR EXPLORE RALEIGH
// Only 3 short functions that are easy to read and explain!
// ==========================================================

// 1. FILTER PLACES BY CATEGORY
// Runs when the user clicks "All Places", "Museums", "Parks & Art", or "Sports & Fun"
function filterPlaces(category, clickedButton) {
  // Highlight the button that was clicked
  let buttons = document.querySelectorAll(".filter-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  clickedButton.classList.add("active");

  // Show or hide each place card based on its data-category attribute
  let cards = document.querySelectorAll(".place-card");
  for (let i = 0; i < cards.length; i++) {
    let cardCategory = cards[i].dataset.category;

    if (category === "all" || cardCategory === category) {
      cards[i].classList.remove("hidden");
    } else {
      cards[i].classList.add("hidden");
    }
  }
}

// 2. SWITCH SEASONAL EVENTS
// Runs when the user clicks "Spring", "Summer", "Fall", or "Winter"
function showSeason(season, clickedButton) {
  // Update active button style
  let buttons = document.querySelectorAll(".season-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  clickedButton.classList.add("active");

  // Find the box where we display the events
  let box = document.getElementById("season-box");

  if (season === "spring") {
    box.innerHTML =
      "<h3>Spring in Raleigh</h3>" +
      "<p><strong>Art in Bloom:</strong> Floral designers display flower art next to paintings at NCMA.</p>" +
      "<p><strong>NC 'Cuegrass Festival:</strong> Live bluegrass music and local barbecue downtown.</p>";
  } else if (season === "summer") {
    box.innerHTML =
      "<h3>Summer in Raleigh</h3>" +
      "<p><strong>Outdoor Movies at NCMA:</strong> Watch family movies under the stars in the art park.</p>" +
      "<p><strong>Sunflower Walks at Dix Park:</strong> Walk through bright yellow sunflower fields in July.</p>";
  } else if (season === "fall") {
    box.innerHTML =
      "<h3>Fall in Raleigh</h3>" +
      "<p><strong>North Carolina State Fair:</strong> 11 days of rides, farm exhibits, and fair food every October.</p>" +
      "<p><strong>International Bluegrass Festival:</strong> Free street concerts all across Downtown Raleigh.</p>";
  } else {
    box.innerHTML =
      "<h3>Winter &amp; Holidays in Raleigh</h3>" +
      "<p><strong>NC Chinese Lantern Festival:</strong> Thousands of glowing handmade lanterns near Raleigh.</p>" +
      "<p><strong>First Night Giant Acorn Drop:</strong> Celebrate New Year's Eve with music and a giant copper acorn.</p>";
  }
}

// 3. BUILD A TRIP PLAN
// Runs when the user clicks "Show My Plan"
function makeTripPlan() {
  let choice = document.getElementById("trip-type").value;
  let length = document.getElementById("trip-length").value;
  let resultBox = document.getElementById("trip-result");

  let plans = {
    family: {
      "1day": {
        title: "Family 1-Day Raleigh Plan",
        stops: [
          { label: "Morning", text: "See dinosaur skeletons at the free NC Museum of Natural Sciences." },
          { label: "Lunch", text: "Pick everyone's favorite meal at Morgan Street Food Hall." },
          { label: "Afternoon", text: "Ride the carousel and train at Pullen Park, then grab Two Roosters ice cream!" }
        ]
      },
      weekend: {
        title: "Family 2&ndash;3 Day Raleigh Plan",
        stops: [
          { label: "Day 1", text: "Explore dinosaurs at the NC Museum of Natural Sciences and eat at Morgan Street Food Hall." },
          { label: "Day 2", text: "Spend the morning playing at Marbles Kids Museum, then ride the carousel at Pullen Park." },
          { label: "Day 3", text: "Walk the outdoor sculpture trails at NC Museum of Art Park and grab Two Roosters ice cream." }
        ]
      },
      extended: {
        title: "Family 4+ Day Raleigh Plan",
        stops: [
          { label: "Days 1&ndash;2", text: "Visit the NC Museum of Natural Sciences, Marbles Kids Museum, and Downtown Raleigh." },
          { label: "Days 3&ndash;4", text: "Enjoy Pullen Park rides, NC Museum of Art Park trails, and sunny picnics on Raleigh greenways." },
          { label: "Extra Fun", text: "Catch a Hurricanes hockey game or family show at Lenovo Center and try NC barbecue at The Pit." }
        ]
      }
    },
    arts: {
      "1day": {
        title: "Art &amp; Park Lover 1-Day Plan",
        stops: [
          { label: "Morning", text: "Walk the 164-acre trails and outdoor sculptures at NC Museum of Art." },
          { label: "Lunch", text: "Enjoy local southern food in Downtown Raleigh." },
          { label: "Afternoon", text: "Visit downtown art galleries or stay for the First Friday Art Walk!" }
        ]
      },
      weekend: {
        title: "Art &amp; Park Lover 2&ndash;3 Day Plan",
        stops: [
          { label: "Day 1", text: "Tour the indoor galleries and 164-acre outdoor sculpture park at NC Museum of Art." },
          { label: "Day 2", text: "Stroll along Raleigh's shaded greenways and relax by the lake at historic Pullen Park." },
          { label: "Day 3", text: "Browse downtown galleries on Fayetteville Street or plan for First Friday Art Walk." }
        ]
      },
      extended: {
        title: "Art &amp; Park Lover 4+ Day Plan",
        stops: [
          { label: "Days 1&ndash;2", text: "Take your time with NC Museum of Art galleries, outdoor trails, and seasonal Art in Bloom or outdoor movies." },
          { label: "Days 3&ndash;4", text: "Explore Historic Oakwood architecture, Pullen Park, and miles of city greenway paths." },
          { label: "Evenings", text: "Experience First Friday Art Walk, local coffee shops, and concerts in Downtown Raleigh." }
        ]
      }
    },
    foodie: {
      "1day": {
        title: "Food &amp; Downtown Explorer 1-Day Plan",
        stops: [
          { label: "Morning", text: "Stroll historic oak-lined streets in Historic Oakwood." },
          { label: "Lunch", text: "Try authentic NC pit-cooked barbecue at The Pit." },
          { label: "Evening", text: "Explore Fayetteville Street and cheer on a Hurricanes game or concert!" }
        ]
      },
      weekend: {
        title: "Food &amp; Downtown Explorer 2&ndash;3 Day Plan",
        stops: [
          { label: "Day 1", text: "Sample dozens of local stalls at Morgan Street Food Hall and walk Fayetteville Street." },
          { label: "Day 2", text: "Explore Historic Oakwood, enjoy NC pit-cooked barbecue at The Pit, and grab Two Roosters ice cream." },
          { label: "Day 3", text: "Catch a downtown art walk, local festival, or evening event at Lenovo Center." }
        ]
      },
      extended: {
        title: "Food &amp; Downtown Explorer 4+ Day Plan",
        stops: [
          { label: "Days 1&ndash;2", text: "Stay at The Longleaf Hotel or Raleigh Marriott City Center and taste local favorites at Morgan Street Food Hall and The Pit." },
          { label: "Days 3&ndash;4", text: "Mix food stops with free downtown museums, Historic Oakwood walks, and Two Roosters ice cream." },
          { label: "Nightlife", text: "Enjoy First Friday Art Walk, live music, or a Carolina Hurricanes hockey game." }
        ]
      }
    },
    accessible: {
      "1day": {
        title: "Accessible 1-Day Raleigh Plan",
        stops: [
          { label: "Morning", text: "Visit the NC Museum of Natural Sciences, featuring elevator access, wide galleries, and sensory-friendly spaces." },
          { label: "Lunch", text: "Dine at Morgan Street Food Hall with step-free entry and plenty of ground-floor seating." },
          { label: "Afternoon", text: "Enjoy smooth paved trails at NC Museum of Art Park or accessible paths and rides at Pullen Park." }
        ]
      },
      weekend: {
        title: "Accessible 2&ndash;3 Day Raleigh Plan",
        stops: [
          { label: "Day 1", text: "Explore the wheelchair-accessible exhibits at NC Museum of Natural Sciences and eat at Morgan Street Food Hall." },
          { label: "Day 2", text: "Take in paved outdoor sculpture paths and indoor elevators at NC Museum of Art, then rest at a downtown hotel like Raleigh Marriott City Center." },
          { label: "Day 3", text: "Spend a relaxed morning on Pullen Park's level lakeside paths and treat yourself to Two Roosters ice cream." }
        ]
      },
      extended: {
        title: "Accessible 4+ Day Raleigh Plan",
        stops: [
          { label: "Days 1&ndash;2", text: "Pace your visit across Downtown Raleigh's accessible museums (NC Museum of Natural Sciences and Marbles Kids Museum) with step-free dining nearby." },
          { label: "Days 3&ndash;4", text: "Enjoy paved greenways, NC Museum of Art Park, and accessible lakeside views at Pullen Park." },
          { label: "Evenings", text: "Take in an accessible event or Hurricanes game at Lenovo Center, or stroll flat downtown sidewalks during First Friday Art Walk." }
        ]
      }
    }
  };

  let selectedPlan = plans[choice][length];
  let html = "<h3>" + selectedPlan.title + "</h3>";

  for (let i = 0; i < selectedPlan.stops.length; i++) {
    html +=
      "<p><strong>" +
      selectedPlan.stops[i].label +
      ":</strong> " +
      selectedPlan.stops[i].text +
      "</p>";
  }

  resultBox.innerHTML = html;
}
