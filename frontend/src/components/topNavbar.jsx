import React from 'react';

export default function TopNavbar({onNavigate, onSearch, onFilter}) {
    const categories = ['All', 'Iphones', 'Samsung', 'Laptops'];

    return (
        <nav style={styles.topNav}>
            <div
                style={styles.logo}
                onClick={() => onNavigate('home')}
                title='Return to Home'>
                Lionera
            </div>

            <div style={styles.categoriesContainer}>
                {categories.map((category)=>(
                    <span
                        key={category}
                        style={styles.categoryTab}
                        onClick={() => onFilter(category)}>
                            {category}
                    </span>
                ))}
            </div>

            <div style={styles.searchContainer}>
                <input
                type='text'
                placeholder='Search systems'
                style={styles.searchInput}
                onChange={(e) => onSearch(e.target.value)}></input>
                <button style={styles.filterBtn}>
                    ⚙️
                </button>
            </div>
        </nav>
    );
}

const styles ={
    topNav: {
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
        justifyContent: 'space-between',
        padding: '0 24px',
        height: '70px',
        backgroundColor: '#1e1b4b',
        borderBottom: '2px solid #4c1d95',
        position: 'sticky',
        top: 0,
    },
    logo: {
        fontSize: '22px',
        fontWeight: 'bold',
        color: '#60378a',
        transition: 'color 0.2s',
        padding: '6px 12px',
        borderRadius: '4px'
    },
    searchContainer: {
        display: 'flex',
        alighItems: 'center',
        gap: '12px'
    },
    searchInput: {
        backgroundColor: '#541293',
        border: 'none',
        borderRadius: '6px',
        padding: '8px 14px',
        color: '#4b3939',
        cursor: 'pointer'
    },
    categoriesContainer:{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        justifyContent: 'flex-start',
        padding: '10px 16px',
        overflowX: 'auto',
        whiteSpace: 'nowrap',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
    },
    categoryTab:{
        padding:'8px 16px',
        borderRadius: '20px',
        backgroundColor: '#2c146e',
        color: '#386555',
        border: '1px solid #383766',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'all 0.15s ease'
    }
};