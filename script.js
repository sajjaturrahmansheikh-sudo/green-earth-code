const loadingSpinner = document.getElementById("loading-spinner");
const allTreesBtn = document.getElementById("allTrees");
const totalPrice = document.getElementById("totalPrice");
const emptyCartMessage = document.getElementById("empty-cart-message")
let cart = [];

const manageSpinner = (status) => {
    if (status === true) {
        loadingSpinner.classList.remove("hidden");
        document.getElementById("trees-container").classList.add("hidden");
    } else {
        loadingSpinner.classList.add("hidden");
        document.getElementById("trees-container").classList.remove("hidden");
    }
}



const removeActive = () => {
    const categoryButtons = document.querySelectorAll(".category-btn");
    categoryButtons.forEach(btn => btn.classList.remove("active"));
}


const loadCategory = () => {

    fetch("https://openapi.programming-hero.com/api/categories")
        .then(res => res.json())
        .then(data => displayCategory(data.categories))


}

const selectCategory = async (categoryId, btn) => {
    manageSpinner(true);
    const allButtons = document.querySelectorAll("#categoryContainer button , #allTrees");
    // All Buttons
    allButtons.forEach(btn => {
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-outline");
    })
    btn.classList.add("btn-primary");
    btn.classList.remove("btn-outline");
    console.log(btn)

    const res = await fetch(`https://openapi.programming-hero.com/api/category/${categoryId}`);
    const data = await res.json();
    console.log(data)
    dispalyTrees(data.plants)
    manageSpinner(false);

}

allTreesBtn.addEventListener("click", () => {
    const allButtons = document.querySelectorAll("#categoryContainer button , #allTrees");

    allButtons.forEach(btn => {
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-outline");
    })

    allTreesBtn.classList.add("btn-primary");
    allTreesBtn.classList.remove("btn-outline");

    loadTrees()
})






// dispaly categories

const displayCategory = (categories) => {
    const categoriesContainer = document.getElementById("categoryContainer");
    categoriesContainer.innerHTML = "";

    categories.forEach(category => {
        const btn = document.createElement("button");
        btn.className = 'btn btn-outline w-full category-btn';
        btn.textContent = category.category_name;
        btn.onclick = () => selectCategory(category.id, btn);




        categoriesContainer.append(btn)
    });

}


const loadTrees = () => {
    manageSpinner(true);
    fetch("https://openapi.programming-hero.com/api/plants")
        .then(res => res.json())
        .then(data => dispalyTrees(data.plants))
}

// {
//     "id": 1,
//     "image": "https://i.ibb.co.com/cSQdg7tf/mango-min.jpg",
//     "name": "Mango Tree",
//     "description": "A fast-growing tropical tree that produces delicious, juicy mangoes during summer. Its dense green canopy offers shade, while its sweet fruits are rich in vitamins and minerals.",
//     "category": "Fruit Tree",
//     "price": 500
// }


const dispalyTrees = (plants) => {
    const treesContainer = document.getElementById("trees-container");
    treesContainer.innerHTML = '';
    plants.forEach(plant => {

        const treesCard = document.createElement("div");
        treesCard.className = `card bg-base-100  shadow-sm border-b-2 ${plant.price > 500 ? "border-red-500" : "border-green-500"} `;
        treesCard.innerHTML = `
            <figure>
                                <img class="h-48 object-cover w-full" src="${plant.image}"
                                    alt="Shoes" />
                            </figure>
                            <div class="card-body">
                                <h2 class="card-title"> ${plant.name} </h2>
                                <p class="line-clamp-2"> ${plant.description} </p>

                                <div class="badge badge-outline badge-success"> ${plant.category} </div>
                                <div class="card-actions justify-between items-center">
                                    <h2 class="font-bold text-2xl ${plant.price > 500 ? "text-red-500" : "text-[#49DC7F]"}">$${plant.price}</h2>
                                    <button onclick="addToCart(${plant.id} , '${plant.name}' , ${plant.price})" class="btn btn-success text-white">Cart</button>
                                </div>
                            </div>
        
        `

        treesContainer.append(treesCard);
    })
    manageSpinner(false);

}

const addToCart = (id, name, price) => {
    // console.log(id, name, price)

    const existingItem = cart.find((item) => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    }else{
        cart.push({
            id,
            name,
            price,
            quantity:1,
        })
    }
    updateCart();

}

const updateCart = ()=>{
    const cartContainer = document.getElementById("cart-container")
    cartContainer.innerHTML= "";

    if(cart.length=== 0){
        emptyCartMessage.classList.remove("hidden");
        totalPrice.textContent = `$${0}`;
        return;
    }
    emptyCartMessage.classList.add("hidden");

    let total = 0;
    cart.forEach((item)=>{
        total+= item.price * item.quantity;
        const cartItem = document.createElement("div");
        cartItem.className = "card card-body bg-slate-100 font-semibold";
        cartItem.innerHTML= `
            <div class="flex justify-between items-center">
                                    <div>
                                        <h2>${item.name}</h2>
                                        <p>$${item.price} * ${item.quantity}</p>
                                    </div>
                                    <button onclick="removeFormCart(${item.id})" class="btn btn-ghost">X</button>
                                </div>
                                <p class="text-right font-semibold text-xl">$${item.price * item.quantity}</p>

        `
        cartContainer.append(cartItem);
    })
    totalPrice.innerText = `$${total}`


}


const removeFormCart = (id)=>{

    const updateCartElements = cart.filter((item)=> item.id != id);
    cart = updateCartElements;
    updateCart()

}



loadTrees()

loadCategory()