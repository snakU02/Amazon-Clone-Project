//json parse to convert string to an array
export let cart = JSON.parse(localStorage.getItem('cart')) || [{ //empty array for fallback/default
    productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    quantity: 5
}, {
    productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
    quantity: 1
}];



function saveToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}


export function addToCart(selectedQuantity, productId) {
    let matchingItem;

    cart.forEach((cartItem) => {
        if (productId === cartItem.productId) {
            matchingItem = cartItem;
        }
    });

    if (matchingItem) {
        matchingItem.quantity += selectedQuantity;
    } else {
        cart.push({
            productId: productId,
            quantity: selectedQuantity
        });
    }
    //need save to localstorage whenever i add product to cart
    saveToStorage();
}

export function removeFromCart(productId) {
    const newCart = [];

    cart.forEach((cartItem) => {
        if (cartItem.productId !== productId)
            newCart.push(cartItem);
    });
    cart = newCart;
    //need save to localstorage whenever i delete product to cart
    saveToStorage();
}

export function calculateCartQuantity() {
    let cartQuantity = 0;
    cart.forEach((cartItem) => {
        cartQuantity += cartItem.quantity;
    });
    if (cartQuantity === 0) {
        return 0;
    } else {
        return cartQuantity;
    }
}

export function updateQuantity(productId, newQuantity) {
    cart.forEach((cartItem) => {
        if (productId === cartItem.productId) {
            cartItem.quantity = newQuantity;
        }
    });
    console.log(cart);
    saveToStorage();
}

/*
export function updateQuantity(productId, newQuantity) {
    let matchingItem;

    cart.forEach((cartItem) => {
        if (productId === cartItem.productId) {
            matchingItem = cartItem;
        }
    });

    matchingItem.quantity = newQuantity;
    console.log(cart);
    saveToStorage();
}
*/


