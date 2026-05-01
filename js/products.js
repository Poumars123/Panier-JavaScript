// Gestion des produits - Dakar Store

// Base de données des produits (images de Pexels)
const productsData = [
    {
        id: '1',
        name: 'Boubou Sénégalais Traditionnel',
        price: 35000,
        image: 'https://images.pexels.com/photos/8385352/pexels-photo-8385352.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'clothing',
        rating: 5,
        description: 'Magnifique boubou en tissu wax de haute qualité'
    },
    {
        id: '2',
        name: 'Sac en Cuir Artisanal',
        price: 25000,
        image: 'https://images.pexels.com/photos/220818/pexels-photo-220818.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'accessories',
        rating: 4.5,
        description: 'Sac fait main par des artisans locaux'
    },
    {
        id: '3',
        name: 'Collier en Perles Africaines',
        price: 8500,
        image: 'https://images.pexels.com/photos/325876/pexels-photo-325876.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'accessories',
        rating: 4,
        description: 'Collier traditionnel en perles de couleur'
    },
    {
        id: '4',
        name: 'Statue en Bois d\'Ébène',
        price: 45000,
        image: 'https://images.pexels.com/photos/3622160/pexels-photo-3622160.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'crafts',
        rating: 5,
        description: 'Sculpture artisanale en bois d\'ébène'
    },
    {
        id: '5',
        name: 'T-shirt Dakar Street',
        price: 12500,
        image: 'https://images.pexels.com/photos/428338/pexels-photo-428338.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'clothing',
        rating: 4,
        description: 'T-shirt confortable imprimé Dakar'
    },
    {
        id: '6',
        name: 'Bracelet Cuir et Perles',
        price: 4500,
        image: 'https://images.pexels.com/photos/1963950/pexels-photo-1963950.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'accessories',
        rating: 4.5,
        description: 'Bracelet artisanal en cuir et perles'
    },
    {
        id: '7',
        name: 'Natte Traditionnelle',
        price: 18500,
        image: 'https://images.pexels.com/photos/277567/pexels-photo-277567.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'crafts',
        rating: 4,
        description: 'Natte faite main en fibres naturelles'
    },
    {
        id: '8',
        name: 'Chemise Africaine Homme',
        price: 29500,
        image: 'https://images.pexels.com/photos/625789/pexels-photo-625789.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'clothing',
        rating: 4.5,
        description: 'Chemise élégante en tissu africain'
    },
    {
        id: '9',
        name: 'Poterie Décoration',
        price: 12500,
        image: 'https://images.pexels.com/photos/241544/pexels-photo-241544.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'crafts',
        rating: 4,
        description: 'Poterie artisanale pour la décoration'
    },
    {
        id: '10',
        name: 'Boucles d\'Oreilles Wax',
        price: 5500,
        image: 'https://images.pexels.com/photos/1455559/pexels-photo-1455559.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'accessories',
        rating: 4.5,
        description: 'Boucles d\'oreilles en tissu wax'
    },
    {
        id: '11',
        name: 'Robe Cérémonie Africaine',
        price: 55000,
        image: 'https://images.pexels.com/photos/8386223/pexels-photo-8386223.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'clothing',
        rating: 5,
        description: 'Robe élégante pour les grandes occasions'
    },
    {
        id: '12',
        name: 'Masque Africain',
        price: 35000,
        image: 'https://images.pexels.com/photos/167903/pexels-photo-167903.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'crafts',
        rating: 5,
        description: 'Masque traditionnel sculpté à la main'
    }
];

// Fonction pour afficher les produits
function displayProducts(products) {
    const container = document.getElementById('products-container');
    if (!container) return;
    
    if (!products || products.length === 0) {
        container.innerHTML = '<div class="empty-cart">Aucun produit trouvé</div>';
        return;
    }
    
    container.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-overlay">
                    <button class="btn btn-small" onclick="viewProductDetails('${product.id}')">
                        Voir détails
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                </div>
                <div class="product-price">${product.price.toLocaleString()} FCFA</div>
                <button class="add-to-cart" onclick="addToCart({
                    id: '${product.id}',
                    name: '${product.name}',
                    price: ${product.price},
                    image: '${product.image}'
                })">
                    <i class="fas fa-shopping-cart"></i> Ajouter au panier
                </button>
            </div>
        </div>
    `).join('');
}

// Générer les étoiles de notation
function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Afficher les produits vedettes sur la page d'accueil
function displayFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;
    
    const featured = productsData.slice(0, 4);
    container.innerHTML = featured.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-overlay">
                    <button class="btn btn-small" onclick="viewProductDetails('${product.id}')">
                        Voir détails
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                </div>
                <div class="product-price">${product.price.toLocaleString()} FCFA</div>
                <button class="add-to-cart" onclick="addToCart({
                    id: '${product.id}',
                    name: '${product.name}',
                    price: ${product.price},
                    image: '${product.image}'
                })">
                    <i class="fas fa-shopping-cart"></i> Ajouter au panier
                </button>
            </div>
        </div>
    `).join('');
}

// Filtrer les produits
function filterProducts() {
    const searchTerm = document.getElementById('search-input')?.value.toLowerCase() || '';
    const category = document.getElementById('category-filter')?.value || 'all';
    let filtered = [...productsData];
    
    // Filtrer par recherche
    if (searchTerm) {
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }
    
    // Filtrer par catégorie
    if (category !== 'all') {
        filtered = filtered.filter(product => product.category === category);
    }
    
    // Trier
    const sortBy = document.getElementById('sort-filter')?.value || 'default';
    switch (sortBy) {
        case 'price-asc':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
    }
    
    displayProducts(filtered);
}

// Voir les détails du produit
function viewProductDetails(productId) {
    const product = productsData.find(p => p.id === productId);
    if (product) {
        // Créer une modale pour afficher les détails
        const modal = document.createElement('div');
        modal.className = 'product-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <div class="modal-body">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="modal-info">
                        <h2>${product.name}</h2>
                        <div class="product-rating">${generateStars(product.rating)}</div>
                        <div class="modal-price">${product.price.toLocaleString()} FCFA</div>
                        <p>${product.description}</p>
                        <button class="btn btn-primary" onclick="addToCart({
                            id: '${product.id}',
                            name: '${product.name}',
                            price: ${product.price},
                            image: '${product.image}'
                        }); document.querySelector('.close-modal').click();">
                            <i class="fas fa-shopping-cart"></i> Ajouter au panier
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Styles de la modale
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        
        const modalContent = modal.querySelector('.modal-content');
        modalContent.style.cssText = `
            background: white;
            border-radius: 10px;
            max-width: 800px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
        `;
        
        const modalBody = modal.querySelector('.modal-body');
        modalBody.style.cssText = `
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 30px;
            padding: 30px;
        `;
        
        modalBody.querySelector('img').style.cssText = `
            width: 100%;
            height: auto;
            border-radius: 10px;
        `;
        
        const closeBtn = modal.querySelector('.close-modal');
        closeBtn.style.cssText = `
            position: absolute;
            top: 10px;
            right: 20px;
            font-size: 30px;
            cursor: pointer;
            color: #333;
        `;
        
        closeBtn.onclick = () => modal.remove();
        
        document.body.appendChild(modal);
        
        // Fermer la modale en cliquant en dehors
        modal.onclick = (e) => {
            if (e.target === modal) modal.remove();
        };
        
        // Responsive pour la modale
        const style = document.createElement('style');
        style.textContent = `
            @media (max-width: 768px) {
                .modal-body {
                    grid-template-columns: 1fr !important;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Écouter les événements de filtrage
if (window.location.pathname.includes('products.html')) {
    document.addEventListener('DOMContentLoaded', () => {
        displayProducts(productsData);
        
        const searchInput = document.getElementById('search-input');
        const categoryFilter = document.getElementById('category-filter');
        const sortFilter = document.getElementById('sort-filter');
        
        if (searchInput) searchInput.addEventListener('input', filterProducts);
        if (categoryFilter) categoryFilter.addEventListener('change', filterProducts);
        if (sortFilter) sortFilter.addEventListener('change', filterProducts);
    });
}

// Afficher les produits vedettes sur la page d'accueil
if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
    document.addEventListener('DOMContentLoaded', displayFeaturedProducts);
}

// Exporter les fonctions globalement
window.viewProductDetails = viewProductDetails;
window.filterProducts = filterProducts;
window.generateStars = generateStars;