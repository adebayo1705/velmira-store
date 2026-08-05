const wishlistItems = document.querySelector("#wishlistItems");
const emptyWishlist = document.querySelector("#emptyWishlist");

let wishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];

function loadWishlist() {

    wishlistItems.innerHTML = "";

    if (wishlist.length === 0) {

        emptyWishlist.style.display = "block";
        wishlistItems.style.display = "none";

        return;

    }

    emptyWishlist.style.display = "none";
    wishlistItems.style.display = "grid";

    wishlist.forEach(product => {

        wishlistItems.innerHTML += `

        <div class="wishlist-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="wishlist-info">

                <p>${product.category}</p>

                <h3>${product.name}</h3>

                <div class="wishlist-price">
                    ₦${Number(product.price).toLocaleString()}
                </div>

                <button
                    class="remove-btn"
                    onclick="removeWishlist(${product.id})">

                    Remove

                </button>

            </div>

        </div>

        `;

    });

}

function removeWishlist(id){

    wishlist = wishlist.filter(product => product.id != id);

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    loadWishlist();

}

loadWishlist();