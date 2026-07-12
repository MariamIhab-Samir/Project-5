import React, {useState, useEffect} from 'react';
import BottomNavbar from '../components/bottomNavbar';
import SearchBar from '../components/searchBar';
import FilterBar from '../components/filterBar';
import PaginationControls from '../components/pagination';

export default function ProductDetails({product, onBack, onAddToCart}){
    if(!product) return <div style={detailsStyles.errorText}>Error: Selected product node is empty.</div>;

    const hasColors=product.colors && product.colors.length>0;
    const [selectedColor, setSelectedColor]= useState(hasColors ? product.colors[0]:null);

    useEffect(()=>{
        setSelectedColor(hasColors ? product.colors[0]:null);
    }, [product, hasColors]);

    const activeImageSrc=selectedColor ? selectedColor.img: (product.defaultImg || '/assets/placeholder.png');

    return(
        <div style={detailsStyles.container}>
            <button onClick={onBack} style={detailsStyles.backBtn}>
                ⬅️ Return to Global Catalog
            </button>
            
            <div style={detailsStyles.mainCard}>
                <div style={detailsStyles.mediaGallery}>
                    <div style={detailsStyles.mainImageWrapper}>
                        <img
                        src={activeImageSrc}
                        alt={`${product.name} active look`}
                        style={detailsStyles.mainDisplayImg}></img>
                    </div>
                    {hasColors && (
                        <div style={detailsStyles.thumbnailRow}>
                            {product.colors.map((colorItem)=>(
                                <img
                                key={colorItem.name}
                                src={colorItem.img}
                                alt={colorItem.name}
                                onClick={()=>setSelectedColor(colorItem)}
                                style={{
                                    ...detailsStyles.thumbnail,
                                    borderColor: selectedColor?.name===colorItem.name? '#a85557':'#334155'
                                }}
                                title={`Preview ${colorItem.name}`}>
                                </img>
                            ))}
                        </div>
                    )}
                </div>
                <div style={detailsStyles.specSleeve}>
                    <h2 style={detailsStyles.title}>{product.name}</h2>
                    <span style={detailStyles.categoryBadge}>{product.category}</span>
                    <p style={detailsStyles.description}>/</p>

                    {hasColors && (
                        <div style={detailsStyles.colorPickerSection}>
                            <span style={detailsStyles.pickerLabel}>
                                Active Finish: <strong style={{color: '#493030'}}>{selectedColor?.name}</strong>
                            </span>
                            <div style={detailsStyles.colorButtonCluster}>
                                {product.colors.map((colorItem)=>(
                                    <button
                                    key={colorItem.name}
                                    onClick={()=>setSelectedColor(colorItem)}
                                    style={{
                                        ...detailsStyles.colorSelectBtn,
                                        backgroundColor: selectedColor?.name === colorItem.name ? '#432578':'#1e1b4b',
                                        border: selectedColor?.name === colorItem.name ? '1px solid #301d43': '1px solid #2d1058'
                                    }}>
                                        {colorItem.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    <div style={detailsStyles.metaGrid}>
                        <div style={detailsStyles.metaNode}>
                            <span style={detailsStyles.metaLabel}>Rating Index:</span>
                            <span style={detailsStyles.metaValue}>⭐ ({product.reviewCount || 0} audits)</span>
                        </div>
                        <div style={detailsStyles.metaNode}>
                            <span style={detailsStyles.metaLabel}>Financial Valuation</span>
                            <span style={detailsStyles.priceValue}>${product.price}</span>
                        </div>
                    </div>
                    <button
                        onClick={()=> onAddToCart(product.id)}
                        style={detailsStyles.cartBtn}>
                        Allocate Unit to Session Cart
                    </button>
                </div>
            </div>
        </div>
    )
}

const detailsStyles = {
    container: {
        backgroundColor: '#090514',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column'
    },
    backBtn:{
        alignSelf: 'flex-start',
        backgroundColor:'#453363',
        border:'none',
        padding:'10px',
        color:'#662828',
        cursor:'pointer',
        borderRadius:'4px',
        fontWeight:'bold'
    },
    mainCard:{
        backgroundColor: '#1e1b4b',
        border:'1px solid #4c1d95',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'transform 0.2s',
        flexWrap: 'wrap',
        gap:'32px'
    },
    mediaGallery:{
        backgroundColor: '#32304b',
        border:'1px solid #30105f',
        borderRadius:'6px',
        padding:'20px',
        display:'flex',
        justifyContent:'center',
        alignItems:'center'
    },
    mainDisplayImg:{
        maxHeight:'300px',
        width:'auto',
        objectFit:'contain'
    },
    thumbnailRow:{
        display:'flex',
        gap:'10px',
        flexWrap:'wrap'
    },
    thumbnail:{
        width:'50px',
        height:'50px',
        objectFit:'contain',
        backgroundColor:'#0f172a',
        border:'2px solid transparent',
        padding:'4px',
        borderRadius:'4px',
        cursor:'pointer'
    },
    specSleeve:{
        flex:'1.2',
        minWidth:'300px',
        display:'flex',
        flexDirection:'column',
        gap:'14px'
    },
    title:{
        color: '#6d5050',
        margin: 0,
        fontSize: '16px'
    },
    categoryBadge:{
        alignSelf:'flex-start',
        backgroundColor:'#3b0764',
        color: '#706d4c',
        padding:'4px 10px',
        margin: 0,
        fontSize: '12px',
        fontWeight:'bold'
    },
    description:{
        color:'#94a3b8',
        fontSize:'14px',
        lineHeight:'1.6',
        margin:0
    },
    colorPickerSection:{
        display: 'flex',
        flexDirection:'column',
        gap:'8px',
        padding:'12px 0',
        borderTop:'1px solid #1e1b4b'
    },
    pickerLabel:{
        fontSize:'13px',
        color:'#534678'
    },
    activeColorText:{
        color:'#3a1919'
    },
    colorButtonCluster:{
        display:'flex',
        gap:'8px',
        flexWrap:'wrap'
    },
    colorSelectBtn:{
        display:'flex',
        gap:'8px',
        flexWrap:'wrap'
    },
    colorSelectBtn:{
        backgroundColor: '#7c3aed',
        border: 'none',
        borderRadius: '4px',
        color: '#491d1d',
        padding: '6px 12px',
        cursor: 'pointer',
        fontWeight: '6px'
    }, 
    metaGrid:{
        display:'flex',
        flexDirection:'column',
        gap:'12px',
        padding:'16px 0',
        borderTop:'1px solid #1e1b4b'
    },
    metaValue:{
        color:'#2c2020',
        fontWeight:'500'
    },
    priceValue:{
        color:'#2c6e56',
        fontWeight:'bold',
        fontSize:'20px'
    },
    cartBtn: {
        width:'36px',
        height:'36px',
        borderRadius:'4px',
        cursor:'pointer',
        fontWeight:'bold',
        fontSize:'14px',
        display:'flex',
        alignItems:'center',
        justifyContent:'center',
        transition:'all 0.2s',
        backgroundColor:'#1e1b4b',
        border: '1px solid #2b0f54',
        color:'#5f2525'
    },
    errorText:{
        color:'#ef4444'
    }
}