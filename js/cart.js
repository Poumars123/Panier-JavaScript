// Gestion du panier d'achat - Dakar Store

// Clé pour le localStorage
const CART_KEY = 'dakar_store_cart';

// Récupérer le panier
function getCart() {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
}

// Sauvegarder le panier
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
}

// Ajouter au panier
function addToCart(product) {
    let cart = getCart();
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
        showNotification(`Quantité de ${product.name} mise à jour`, 'success');
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
        showNotification(`${product.name} ajouté au panier!`, 'success');
    }
    
    saveCart(cart);
    updateCartDisplay();
}

// Supprimer du panier
function removeFromCart(productId) {
    let cart = getCart();
    const product = cart.find(item => item.id === productId);
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    if (product) {
        showNotification(`${product.name} retiré du panier`, 'info');
    }
    updateCartDisplay();
}

// Mettre à jour la quantité
function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    let cart = getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCart(cart);
        updateCartDisplay();
    }
}

// Calculer le total du panier
function calculateTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Compter le nombre d'articles
function getTotalItems() {
    const cart = getCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// Mettre à jour le compteur du panier
function updateCartCount() {
    const totalItems = getTotalItems();
    const cartCountElements = document.querySelectorAll('#cart-count');
    cartCountElements.forEach(el => {
        if (el) el.textContent = totalItems;
    });
}

// Afficher une notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Styles de la notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Mettre à jour l'affichage du panier
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartSummaryContainer = document.getElementById('cart-summary');
    
    if (!cartItemsContainer) return;
    
    const cart = getCart();
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Votre panier est vide</h3>
                <p>Ajoutez des produits à votre panier pour continuer</p>
                <a href="products.html" class="btn btn-primary">Continuer vos achats</a>
            </div>
        `;
        if (cartSummaryContainer) {
            cartSummaryContainer.innerHTML = '';
        }
        return;
    }
    
    // Afficher les articles
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <div class="cart-item-price">${item.price.toLocaleString()} FCFA</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                </div>
            </div>
            <div class="cart-item-total">
                <div class="price">${(item.price * item.quantity).toLocaleString()} FCFA</div>
                <button class="remove-item" onclick="removeFromCart('${item.id}')">
                    <i class="fas fa-trash"></i> Supprimer
                </button>
            </div>
        </div>
    `).join('');
    
    // Afficher le résumé
    const subtotal = calculateTotal();
    const shipping = subtotal > 50000 ? 0 : 3000;
    const total = subtotal + shipping;
    
    if (cartSummaryContainer) {
        cartSummaryContainer.innerHTML = `
            <h3>Résumé de la commande</h3>
            <div class="summary-item">
                <span>Sous-total</span>
                <span>${subtotal.toLocaleString()} FCFA</span>
            </div>
            <div class="summary-item">
                <span>Livraison</span>
                <span>${shipping === 0 ? 'Gratuit' : shipping.toLocaleString() + ' FCFA'}</span>
            </div>
            <div class="summary-item summary-total">
                <strong>Total</strong>
                <strong>${total.toLocaleString()} FCFA</strong>
            </div>
            <button class="btn btn-primary checkout-btn" onclick="checkout()">
                Passer la commande
            </button>
        `;
    }
}

// Fonction de checkout
function checkout() {
    const cart = getCart();
    if (cart.length === 0) {
        showNotification('Votre panier est vide', 'info');
        return;
    }
    
    // Simuler une commande
    const total = calculateTotal();
    const message = `Merci pour votre commande! Total: ${total.toLocaleString()} FCFA`;
    showNotification(message, 'success');
    
    // Vider le panier
    localStorage.removeItem(CART_KEY);
    updateCartCount();
    updateCartDisplay();
    
    // Rediriger après 2 secondes
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000);
}

// Initialiser la page panier
if (window.location.pathname.includes('cart.html')) {
    document.addEventListener('DOMContentLoaded', updateCartDisplay);
}

// Exporter les fonctions globalement
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.checkout = checkout;

// Ajouter les animations CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);