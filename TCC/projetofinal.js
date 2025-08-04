// Cart Open Close
let cartIcon = document.querySelector('#cart-icon');
let cart = document.querySelector('.cart');
let closeCart = document.querySelector('#close-cart');

// Open Cart
cartIcon.onclick = () => {
    cart.classList.add("active");
};

// Close Cart
closeCart.onclick = () => {
    cart.classList.remove("active");
};

// Inicializa o carrinho
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ready);
} else {
    ready();
}

// Função principal
function ready() {
    // Remover item do carrinho
    var removeCartButtons = document.getElementsByClassName("cart-remove");
    for (var i = 0; i < removeCartButtons.length; i++) {
        var button = removeCartButtons[i];
        button.addEventListener("click", removeCartItem);
    }

    // Mudar quantidade
    var quantityInputs = document.getElementsByClassName("cart-quantity");
    for (var i = 0; i < quantityInputs.length; i++) {
        var input = quantityInputs[i];
        input.addEventListener("change", quantityChanged);
    }

    // Adicionar ao carrinho
    var addCart = document.getElementsByClassName("add-cart");
    for (var i = 0; i < addCart.length; i++) {
        var button = addCart[i];
        button.addEventListener("click", addCartClicked);
    }

    loadCartItems(); // Carregar itens do localStorage
}

// Remover item do carrinho
function removeCartItem(event) {
    var buttonClicked = event.target;
    buttonClicked.parentElement.remove(); // Remove o item do carrinho
    updateTotal(); // Atualiza o total
    saveCartItems(); // Salva o estado atual do carrinho
    updateCartIcon(); // Atualiza a quantidade no ícone do carrinho
}

// Alterar quantidade
function quantityChanged(event) {
    var input = event.target;
    if (isNaN(input.value) || input.value <= 0) {
        input.value = 1; // Garante que a quantidade mínima seja 1
    }
    updateTotal(); // Atualiza o total
    saveCartItems(); // Salva o estado atual do carrinho
    updateCartIcon(); // Atualiza a quantidade no ícone do carrinho
}

// Adicionar ao carrinho
function addCartClicked(event) {
    var button = event.target;
    var shopProducts = button.parentElement;
    var title = shopProducts.getElementsByClassName('product-title')[0].innerText;
    var price = shopProducts.getElementsByClassName('price')[0].innerText;
    var productImg = shopProducts.getElementsByClassName('product-img')[0].src;
    addProductToCart(title, price, productImg); // Adiciona o produto ao carrinho
    updateTotal(); // Atualiza o total
    saveCartItems(); // Salva o estado atual do carrinho
    updateCartIcon(); // Atualiza a quantidade no ícone do carrinho
}

// Adiciona o produto ao carrinho
function addProductToCart(title, price, productImg) {
    var cartShopBox = document.createElement('div');
    cartShopBox.classList.add('cart-box');
    var cartItem = document.getElementsByClassName('cart-content')[0];
    var cartItemsNames = cartItem.getElementsByClassName('cart-product-title');

    // Verifica se o produto já está no carrinho
    for (var i = 0; i < cartItemsNames.length; i++) {
        if (cartItemsNames[i].innerText === title) {
            alert('Você já adicionou esse produto ao seu carrinho');
            return; // Sai da função se o produto já está no carrinho
        }
    }

    // Monta o HTML do item do carrinho
    var cartBoxContent = `
        <img src="${productImg}" alt="" class="cart-img">
        <div class="detail-box">
            <div class="cart-product-title">${title}</div>
            <div class="cart-price">${price}</div>
            <input type="number" value="1" class="cart-quantity" />
        </div>
        <i class='bx bxs-trash-alt cart-remove'></i>`;
    cartShopBox.innerHTML = cartBoxContent;
    cartItem.append(cartShopBox);

    // Adiciona eventos para remover e mudar a quantidade
    cartShopBox.getElementsByClassName('cart-remove')[0].addEventListener('click', removeCartItem);
    cartShopBox.getElementsByClassName('cart-quantity')[0].addEventListener('change', quantityChanged);
    
    saveCartItems(); // Salva o estado atual do carrinho
    updateCartIcon(); // Atualiza a quantidade no ícone do carrinho
}

// Atualiza o total
function updateTotal() {
    var cartContent = document.getElementsByClassName("cart-content")[0];
    var cartBoxes = cartContent.getElementsByClassName("cart-box");
    var total = 0;

    for (var i = 0; i < cartBoxes.length; i++) {
        var cartBox = cartBoxes[i];
        var priceElement = cartBox.getElementsByClassName("cart-price")[0];
        var quantityElement = cartBox.getElementsByClassName("cart-quantity")[0];
        
        // Converte o preço para número
        var price = parseFloat(priceElement.innerText.replace("R$", "").replace(",", ".").trim());
        var quantity = quantityElement.value;
        total += price * quantity; // Soma ao total
    }

    // Arredonda e exibe o total com duas casas decimais
    total = Math.round(total * 100) / 100;
    document.getElementsByClassName("total-price")[0].innerText = "R$" + total.toFixed(2).replace(".", ",");

    // Salva o total no LocalStorage
    localStorage.setItem("cartTotal", total);
}

// Mantendo produtos no carrinho com LocalStorage
function saveCartItems() {
    var cartContent = document.getElementsByClassName('cart-content')[0];
    var cartBoxes = cartContent.getElementsByClassName('cart-box');
    var cartItems = [];

    for (var i = 0; i < cartBoxes.length; i++) {
        var cartBox = cartBoxes[i];
        var titleElement = cartBox.getElementsByClassName('cart-product-title')[0];
        var priceElement = cartBox.getElementsByClassName('cart-price')[0];
        var quantityElement = cartBox.getElementsByClassName('cart-quantity')[0];
        var productImg = cartBox.getElementsByClassName('cart-img')[0].src;

        var item = {
            title: titleElement.innerText,
            price: priceElement.innerText,
            quantity: quantityElement.value,
            productImg: productImg,
        };
        cartItems.push(item); // Adiciona o item ao array
    }
    localStorage.setItem('cartItems', JSON.stringify(cartItems)); // Salva no LocalStorage
}

// Carrega os itens do carrinho
function loadCartItems() {
    var cartItems = localStorage.getItem('cartItems');
    if (cartItems) {
        cartItems = JSON.parse(cartItems);
        for (var i = 0; i < cartItems.length; i++) {
            var item = cartItems[i];
            addProductToCart(item.title, item.price, item.productImg);
            var cartBoxes = document.getElementsByClassName('cart-box');
            var cartBox = cartBoxes[cartBoxes.length - 1]; // Pega o último item adicionado
            var quantityElement = cartBox.getElementsByClassName('cart-quantity')[0];
            quantityElement.value = item.quantity; // Define a quantidade correta
        }
    }
    var cartTotal = localStorage.getItem('cartTotal');
    if (cartTotal) {
        document.getElementsByClassName('total-price')[0].innerText = "R$" + parseFloat(cartTotal).toFixed(2).replace(".", ",");
    }
    updateCartIcon(); // Atualiza a quantidade no ícone do carrinho
}

// Atualiza a quantidade no ícone do carrinho
function updateCartIcon() {
    var cartBoxes = document.getElementsByClassName("cart-box");
    var quantity = 0;

    for (var i = 0; i < cartBoxes.length; i++) {
        var cartBox = cartBoxes[i];
        var quantityElement = cartBox.getElementsByClassName("cart-quantity")[0];
        quantity += parseInt(quantityElement.value); // Soma as quantidades
    }

    // Atualiza o atributo de quantidade no ícone do carrinho
    var cartIcon = document.querySelector("#cart-icon");
    cartIcon.setAttribute("data-quantity", quantity);
}

// Inicializa a função ready quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", ready);

