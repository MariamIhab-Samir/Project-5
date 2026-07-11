import React from 'react';

export default function TopNavbar({onNavigate, onSearch, onFilter}) {
    const categories = ['All', 'iPhones', 'Samsung', 'Laptops'];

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
        zIndex: 100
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
    }
};