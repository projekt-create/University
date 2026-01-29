const input = document.getElementById("countryInput");
const btn = document.getElementById("searchBtn");
const list = document.getElementById("universities");
const count = document.getElementById("count");

const API_KEY = "LFt5KGqBsPPKnQXPdMU1LUGIH0BbVzWAwJoejkvY";

btn.addEventListener("click", fetchUniversities);

async function fetchUniversities() {
  const country = input.value.trim();
  if (!country) {
    alert("Please enter a country name");
    return;
  }

  list.innerHTML = "Loading...";
  count.textContent = "";

  const lower = country.toLowerCase();

  if (
    lower === "usa" ||
    lower === "united states" ||
    lower === "canada"
  ) {
    fetchFromApiNinjas(country);
  } else {
    fetchFromHipolabs(country);
  }
}

async function fetchFromApiNinjas(country) {
  try {
    const res = await fetch(
      `https://api.api-ninjas.com/v1/university?country=${country}`,
      {
        headers: {
          "X-Api-Key": API_KEY
        }
      }
    );

    const data = await res.json();

    if (!data.length) {
      list.innerHTML = "No universities found";
      return;
    }

    count.textContent = `Found ${data.length} universities`;

    list.innerHTML = "";

    data.forEach(u => {
      list.innerHTML += `
        <div class="university">
          <h3>${u.name}</h3>
          <p><strong>Country:</strong> ${u.country}</p>
          <p><strong>City:</strong> ${u.city}, ${u.state}</p>
          <p><strong>Type:</strong> ${u.institution_type}</p>
          <p><strong>Enrollment:</strong> ${u.enrollment}</p>
          <p><strong>Degrees:</strong> ${u.degree_types.join(", ")}</p>
          <a href="${u.website}" target="_blank">Official Website</a>
        </div>
      `;
    });

  } catch (error) {
    console.error(error);
    list.innerHTML = "Failed to load data from API Ninjas";
  }
}

async function fetchFromHipolabs(country) {
  try {
    const res = await fetch(
      `https://universities.hipolabs.com/search?country=${country}`
    );

    const data = await res.json();

    if (!data.length) {
      list.innerHTML = "No universities found";
      return;
    }

    count.textContent = `Found ${data.length} universities`;

    list.innerHTML = "";

    data.forEach(u => {
      list.innerHTML += `
        <div class="university">
          <h3>${u.name}</h3>
          <p><strong>Country:</strong> ${u.country}</p>
          <a href="${u.web_pages[0]}" target="_blank">Official Website</a>
        </div>
      `;
    });

  } catch (error) {
    console.error(error);
    list.innerHTML = "Failed to load data from Hipolabs API";
  }
}
