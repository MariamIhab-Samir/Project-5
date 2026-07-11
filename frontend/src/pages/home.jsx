import React, {useState} from 'react';
import TopNavbar from '../components/topNavbar';
import BottomNavbar from '../components/bottomNavbar';
import ProductCard from '../components/productCard';
import SearchBar from '../components/searchBar';
import FilterBar from '../components/filterBar';
import PaginationControls from '../components/pagination';

export default function Home({setGlobalScreen}) {

    const [currentView, setCurrentView] = useState('home');
    const [searchQuery, setSearchQuery]=useState('');
    const [selectedCategory, setSelectedCategory]=useState('All');

    const[nameSort, setNameSort]=useState('none');
    const[priceSort, setPriceSort]=useState('none');
    const[ratingSort, setRatingSort]=useState('none');

    const[take, setTake]=useState(undefined);
    const[skip, setSkip]=useState(0);

    const[activeProductId, setActiveProductId]=useState(null);

    const Products=[
        {id:1, name: 'Iphone 17', category: 'Iphones', price: 800, rating: 4.4, reviewContent:0, image:'../assets/products/iphones 17.jpg'},
        {id:2, name: 'Samsung Galaxy S26', category: 'Samsung', price: 900, rating: 4.5, reviewContent: 0, image:'../assets/products/samsungs26.jpg'},
        {id:3, name: 'Hp Omnibook X', category:'Laptops', price: 1150, rating: 4.2, reviewContent: 0, image:'../assets/products/hpOmnibookX.jpg'},
        {id:4, name: 'Dell 14 Plus', category: 'Laptops', price: 850, rating: 3.9, reviewContent: 0, image:'../assets/products/dell14Plus.jpg'}
    ]

    const handleNavigation = (targetView) => {
        setCurrentView(targetView);
    };

    const handleAddToCart = (productId) => {
        const targetedProduct=products
    };

    const handleSortChange=(fieldType, value)=>{
        if(fieldType==='name')setNameSort(value);
        if(fieldType==='price')setPriceSort(value);
        if(fieldType==='rating')setRatingSort(value);
    }

    const handleViewReviews=(productId)=>{
        setActiveProductId(productId);
        setCurrentView('reviews');
    }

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
                        <h2 style={homeLayoutStyles.sectionTitle}>
                            Available Catalog ({selectedCategory})
                        </h2>
                        <div style={homeLayoutStyles.gridGrid}>
                            {paginatedProducts.map(product => (
                                <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={handleAddToCart}
                                onViewReviews={handleViewReviews}>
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

                {currentView === 'cart' && <div style={{color: '#966161'}}> Cart Management View Frame Active</div>}
                {currentView === 'history' && <div style={{color: '#966161'}}>Historical Order Audits Active</div>}
                {currentView === 'settings' && <div style={{color: '#966161'}}> Operational Config Node Core View Active </div>}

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
            </main>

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
    sectionTitle: {
        color: '#864444',
        fontSize: '20px',
        marginBottom:'20px',
        fontWeight: '500'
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