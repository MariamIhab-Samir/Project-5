import React, {useState, useEffect} from 'react';
import{useNavigate, useLocation} from 'react-router-dom';
import ProductCard from '../components/productCard';
import TopNavbar from '../components/topNavbar';
import BottomNavbar from '../components/bottomNavbar';
import SearchBar from '../components/searchBar';
import FilterBar from '../components/filterBar';
import PaginationControls from '../components/pagination';
import ProductModal from '../components/productModal';
import OrderHistory from './orderHistory';

export default function Home({setGlobalScreen}) {
    const navigate=useNavigate();
    const location=useLocation();
    const isAdmin= location.pathname==='/adminTab' || localStorage.getItem('role')==='ADMIN';
    const [currentView, setCurrentView] = useState('home');
    const [searchQuery, setSearchQuery]=useState('');
    const [selectedCategory, setSelectedCategory]=useState('All');

    const[nameSort, setNameSort]=useState('none');
    const[priceSort, setPriceSort]=useState('none');
    const[ratingSort, setRatingSort]=useState('none');

    const[take, setTake]=useState(undefined);
    const[skip, setSkip]=useState(0);

    const[activeProductId, setActiveProductId]=useState(null);

    const [Products, setProducts]= useState([]);
    const [showModal, setShowModal]= useState(false);
    const [editingProduct, setEditingProduct]= useState(null);

    useEffect(()=>{
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try{
            const response = await fetch('http://localhost:5000/api/products');
            const data = await response.json();
            setProducts(data);
        } catch (err) {
            console.error('Failed to fetch products:', err)
        }
    }
    /*const [Products, setProducts]= useState([
        {id:1, name: 'Black Iphone 17', category: 'Iphones', price: 800, rating: 4, reviewContent:0, image:'/assets/products/blackIphone17.jpg'},
        {id:2, name: 'Black Samsung Galaxy S26', category: 'Samsung', price: 900, rating: 5, reviewContent: 0, image:'/assets/products/blackSamsungS26.jpg'},
        {id:3, name: 'Hp Omnibook X', category:'Laptops', price: 1150, rating: 3, reviewContent: 0, image:'/assets/products/hpOmnibookX.jpg'},
        {id:4, name: 'Dell 14 Plus', category: 'Laptops', price: 850, rating: 4, reviewContent: 0, image:'/assets/products/dell14plus.jpg'},
        {id:5, name: 'Blue Iphone 17', category: 'Iphones', price: 800, rating: 4, reviewContent:0, image:'/assets/products/blueIphone17.jpg'},
        {id:6, name: 'White Samsung Galaxy S26', category: 'Samsung', price: 900, rating: 5, reviewContent: 0, image:'/assets/products/whiteSamsungS26.jpg'},
        {id:7, name: 'Green Iphone 17', category: 'Iphones', price: 800, rating: 4, reviewContent:0, image:'/assets/products/greenIphone17.jpg'},
        {id:8, name: 'Violet Samsung Galaxy S26', category: 'Samsung', price: 900, rating: 5, reviewContent: 0, image:'/assets/products/violetSamsungS26.webp'},
        {id:9, name: 'White Iphone 17', category: 'Iphones', price: 800, rating: 4, reviewContent:0, image:'/assets/products/whiteIphone17.jpg'},
        {id:10, name: 'Lenovo Thinkpad X', category:'Laptops', price: 1850, rating: 4, reviewContent: 0, image:'/assets/products/lenovoThinkpadX1.png'},
        {id:11, name: 'Lavender Iphone 17', category: 'Iphones', price: 800, rating: 4, reviewContent:0, image:'/assets/products/lavenderIphone17.jpg'},
    ]);*/

    const handleNavigation = (targetView) => {
        setCurrentView(targetView);
    };

    const[cartItems, setCartItems]= useState([]);
    const handleAddToCart = (productId) => {
        const targetedProduct=Products.find(p=> p.id === productId);
        if (!targetedProduct) return;

        const rawCart= localStorage.getItem('user_cart');
        const currentCart = rawCart ? JSON.parse(rawCart):[];

        const existingItem=currentCart.find(item => item.id === productId);
        let updatedCart;

        if(existingItem){
            updatedCart = currentCart.map(item=>
                item.id === productId ? {...item, quantity: (item.quantity || 1) +1}: item
            );
        }else{
            updatedCart=[...currentCart, {...targetedProduct, quantity: 1, cartId: Date.now()}];
        };

        localStorage.setItem('user_cart', JSON.stringify(updatedCart));
        navigate('/cart');
    }

    const handleSortChange=(fieldType, value)=>{
        if(fieldType==='name')setNameSort(value);
        if(fieldType==='price')setPriceSort(value);
        if(fieldType==='rating')setRatingSort(value);
    }

    const handleViewReviews=(productId)=>{
        setActiveProductId(productId);
        setCurrentView('reviews');
    }

    const handleEditProduct=()=>{
        setEditingProduct(null);
        setShowModal(true);
    };

    const handleAddProductClick = ()=>{
        setEditingProduct(null);
        setShowModal(true);
    };


    const handleDeleteProduct = async (productId) =>{
        const confirmed = window.confirm('Are you sure you want to delete this product?')
        if (!confirmed) return;

        try{
            const token= localStorage.getItem('token');
            const response = await fetch (`http:\\localhost:5000/api/admin/products/${productId}`, {
                method: 'DELETE',
                headers: {'Authorization': `Bearer ${token}`}
            });
            const data= await response.json();
            if(!response.ok) throw new Error('Failed to delete product');
                setProducts(prev => prev.filter(p => p.id !== productId));
        }catch(err){
            alert(err.message);
        }
    };

    const handleModalSuccess = (savedProduct) => {
        if(editingProduct){
            setProducts(prev=> prev.map(p => p.id === savedProduct.id ? savedProduct: p));
        }else{
            setProducts(prev=>[...prev, savedProduct]);
        }
        setShowModal(false);
        setEditingProduct(null);
    };

    const filteredProducts = Products.filter(product => {
        const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const sortedProducts=[...filteredProducts].sort((a, b)=>{
        if(ratingSort!=='none'){
            const scoreA = a.rating || 0;
            const scoreB = b.rating || 0;
            if(scoreA !== scoreB){
                return ratingSort === 'asc' ? scoreA -scoreB:scoreB- scoreA;
            }
        }
        if(priceSort !== 'none'){
            if(a.price !== b.price){
                return priceSort === 'asc' ? a.price-b.price:b.price-a.price;
            }
        }
        if(nameSort!=='none'){
            const nameComparison=a.name.localeCompare(b.name);
            if(nameComparison!==0){
                return nameSort === 'asc' ? nameComparison: -nameComparison
            }
        }
        return 0;
    });

    const paginatedProducts = take
        ? sortedProducts.slice(skip, skip + take)
        : sortedProducts.slice(skip);

    return(
        <div style={homeLayoutStyles.container}>
            <TopNavbar
            onNavigate={handleNavigation}
            onSearch={setSearchQuery}
            onFilter={setSelectedCategory}>
            </TopNavbar>

            <main style={homeLayoutStyles.mainViewport}>
                {currentView === 'home' && (
                    <div>
                        <FilterBar
                        nameSort={nameSort}
                        priceSort={priceSort}
                        ratingSort={ratingSort}
                        onSortChange={handleSortChange}>
                        </FilterBar>
                        <div style={homeLayoutStyles.headerRow}>
                        <h2 style={homeLayoutStyles.sectionTitle}>
                            Available Catalog ({selectedCategory})
                        </h2>
                        {isAdmin && (
                            <button style={homeLayoutStyles.addProductBtn} onClick={handleAddProductClick}>
                                + Add Product
                            </button>
                        )}
                        </div>
                        <div style={homeLayoutStyles.gridGrid}>
                            {paginatedProducts.map(product => (
                                <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={handleAddToCart}
                                onViewReviews={handleViewReviews}
                                onEditProduct={handleEditProduct}
                                onDeleteProduct={handleDeleteProduct}>
                                </ProductCard>
                            ))}
                        </div>
                        <PaginationControls
                        totalItems={sortedProducts.length}
                        take={take}
                        skip={skip}
                        onPageChange={(newSkip)=>setSkip(newSkip)}
                        onTakeChange={(newTake)=>{setTake(newTake); setSkip(0);}}
                        onSkipChange={(newSkip)=>setSkip(newSkip)}
                        >
                        </PaginationControls>
                    </div>
                )}

                {currentView === 'cart' && <div style={{color: '#966161'}}><CartView
                cartItems={cartItems}
                setCartItems={setCartItems}
                onNavigate={handleNavigation}>
                </CartView> Cart Management View Frame Active</div>}
                {currentView === 'history' && <div style={{color: '#966161'}}><OrderHistory onNavigate={handleNavigation}></OrderHistory> Historical Order Audits Active</div>}
                {currentView === 'profile' && <div style={{color: '#966161'}}> Profile and Personal Info management </div>}

                {currentView === 'reviews' && (
                    <div style='backBtn'>
                        <button
                            onClick={()=> setCurrentView('home')} 
                            style={homeLayoutStyles.backBtn}>
                                ⬅️ Back to Home
                        </button>
                        <h3>Review System Logging for Product ID Node: {activeProductId}</h3>
                    </div>
                )}
                {currentView === 'cart' && (
                    <Cart onNavigate={handleNavigation}></Cart>
                )}
                {currentView === 'history' && (
                    <OrderHistory onNavigate={handleNavigation}></OrderHistory>
                )}
            </main>
            {showModal && (
                <ProductModal
                product={editingProduct}
                onClose={()=> {setShowModal(false); setEditingProduct(null);}}
                onSuccess={handleModalSuccess}></ProductModal>
            )}
            <BottomNavbar
                currentView={currentView}
                onNavigate={handleNavigation}> 
            </BottomNavbar>
        </div>
    )
};

const homeLayoutStyles = {
    container: {
        backgroundColor: '#090514',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column'
    },
    mainViewport: {
        flex: 1,
        padding: '30px 24px 100px 24px',
        maxWidth: '1200px',
        width: '100%',
        margin: '0 auto',
        boxSizing: 'border-box'
    },
    headerRow:{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px'
    },
    sectionTitle: {
        color: '#864444',
        fontSize: '20px',
        marginBottom:'20px',
        fontWeight: '500'
    },
    addProductBtn:{
        backgroundColor: '#7c3aed',
        border: 'none',
        borderRadius:'4px',
        color: '#521f1f',
        padding:'8px 16px',
        cursor: 'pointer',
        fontWeight: 'bold'
    },
    gridGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '24px'
    },
    backBtn:{
        backgroundColor:'#453363',
        border:'none',
        padding:'10px',
        color:'#662828',
        cursor:'pointer',
        borderRadius:'4px',
        fontWeight:'bold'
    }
}