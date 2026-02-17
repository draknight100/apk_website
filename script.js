/* ===== CART INITIAL SETUP (STEP 1) ===== */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* ===== SCROLL ===== */
function scrollToFish() {
    document.getElementById("fish").scrollIntoView({ behavior: "smooth" });
}

/* ===== PAGE REDIRECTS ===== */
function goGuppy() { location.href = "guppy.html"; }
function goGold() { location.href = "gold.html"; }
function goMolly() { location.href = "molly.html"; }
function goMonster() { location.href = "monster.html"; }
function goBetta() { location.href = "betta.html"; }
function goGourami() { location.href = "gourami.html"; }
function goGar() { location.href = "gar.html"; }
function goAngel() { location.href = "angel.html"; }
function goOscar() { location.href = "oscar.html"; }
function goParrot() { location.href = "parrot.html"; }
function goTetra() { location.href = "tetra.html"; } 
function goBarb() { location.href = "barb.html"; } 

/* ===== PLANTS ===== */
function goPlants() { location.href = "plants.html"; } 
function goFoxtail() { location.href = "foxtail.html"; } 
function goDuckweed() { location.href = "duckweed.html"; } 
function goHydrilla() { location.href = "hydrilla.html"; } 
function goAmazonsworda() { location.href = "amazonsworda.html"; } 
function goGuppygrass() { location.href = "guppygrass.html"; } 
function goAnubias() { location.href = "anubias.html"; } 
function goWaterwisteria() { location.href = "waterwisteria.html"; } 

/* ===== ACCESSORIES ===== */
function goAccessories() { location.href = "accessoriesfliter.html"; } 
function goOneway() { location.href = "oneway.html"; } 
function goHangon() { location.href = "hangon.html"; } 
function goTopfliter() { location.href = "topfliter.html"; } 
function goFliter() { location.href = "filter.html"; } 
function goToys() { location.href = "toys.html"; } 

/* ===== FOOD ===== */
function goFood() { location.href = "fishfood.html"; } 
function goOptimum() { location.href = "optimum.html"; } 
function goTaiyo() { location.href = "taiyofood.html"; } 

/* ===== ALIAS FIX (VERY IMPORTANT) ===== */
function goAccessoriesfliter() { goAccessories(); }
function goFishFood() { goFood(); }

/* ===== SEARCH DATA ===== */
const fishData = [
    { name: "guppy", img: "images/guppyfront.jpg", action: "goGuppy()" },
    { name: "gold", img: "images/goldimage.jpg", action: "goGold()" },
    { name: "molly", img: "images/mollyimage.jpg", action: "goMolly()" },
    { name: "monster", img: "images/monsterfront.jpg", action: "goMonster()" },
    { name: "betta", img: "images/bettafront1.jpg", action: "goBetta()" },
    { name: "gourami", img: "images/grofront.jpg", action: "goGourami()" },
    { name: "angel", img: "images/angelfront.jpg", action: "goAngel()" },
    { name: "parrot", img: "images/parrotfront.jpg", action: "goParrot()" },
    { name: "tetra", img: "images/wtetrafront.jpg", action: "goTetra()" },
    { name: "brab", img: "images/barbfront.jpg", action: "goBarb()" },
    { name: "gar", img: "images/gar1.jpg", action: "goGar()" },

    { name: "plants", img: "images/plantfront.jpg", action: "goPlants()" },
    { name: "foxtail plant", img: "images/foxtail.jpg", action: "goFoxtail()" },
    { name: "duckweed plant", img: "images/duckweed.jpg", action: "goDuckweed()" },
    { name: "hydrilla plant", img: "images/hydrilla.jpg", action: "goHydrilla()" },
    { name: "guppygrass plant", img: "images/guppygrass.jpg", action: "goGuppygrass()" },
    { name: "amazonsworda plant", img: "images/amazonsword.jpg", action: "goAmazonsworda()" },
    { name: "anubias plant", img: "images/anubias.jpg", action: "goAnubias()" },
    { name: "waterwisteria plant", img: "images/waterwisteria.jpg", action: "goWaterwisteria()" },

    { name: "accessories", img: "images/accessoriesfront.jpg", action: "goAccessoriesfliter()" },
    { name: "toys", img: "images/toysfront.jpg", action: "goToys()" },

    { name: "food", img: "images/fishfoodfront.jpg", action: "goFishFood()" },
    { name: "optimum", img: "images/optimumfront.jpg", action: "goOptimum()" },
    { name: "taiyo", img: "images/taiyofront.jpg", action: "goTaiyo()" }
];

/* ===== SEARCH FUNCTION ===== */
function searchFish() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const mainFish = document.getElementById("fish");
    const results = document.getElementById("searchResults");

    results.innerHTML = "";

    if (!input) {
        mainFish.style.display = "";
        return;
    }

    mainFish.style.display = "none";

    fishData
        .filter(f => f.name.includes(input))
        .forEach(f => {
            const card = document.createElement("div");
            card.className = "fish-card center";
            card.innerHTML = `
                <img src="${f.img}">
                <h3>${f.name.toUpperCase()}</h3>
                <button class="buy-btn" onclick="${f.action}">View</button>
            `;
            results.appendChild(card);
        });
}

/* ===== ADD TO CART (STEP 2) ===== */
function buyFish(name, price, image) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = {
        name: name,
        price: price,
        image: image,
        qty: 1
    };

    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // Support for buy.html
    localStorage.setItem("fishName", name);
    localStorage.setItem("fishPrice", price);
    localStorage.setItem("fishImage", image);

    window.location.href = "buy.html";
}


/* ===== MOBILE MENU ===== */
function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("show");
}
