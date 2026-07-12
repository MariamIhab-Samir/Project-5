import React from 'react';

export default function OrderHistory({orders: dynamicOrders}){
    const orders = dynamicOrders || (() => {
        const localData= localStorage.getItem('order_history');
        return localData ? JSON.parse(localData) : [];
    })();

    if(orders.length ===0){
        return(
            <div style={historyStyles.container}>
                <h2 style={historyStyles.title}>Historical Transaction Logs</h2>
                    <p style={historyStyles.emptyMsg}>
                        No past transactions recorded in this system node profile.
                    </p>
                </div>
            );
        }
            return(
                <div style={historyStyles.container}>
                <h2 style={historyStyles.title}>Historical Transaction Logs</h2>
                <div style={historyStyles.tableWrapper}>
                    <div style={historyStyles.tableHeader}>
                        <div style={historyStyles.hashCol}>Order Hash String Id</div>
                        <div style={historyStyles.dateCol}>Timestamp</div>
                        <div style={historyStyles.priceCol}>Total Value</div>
                        <div style={historyStyles.statusCol}>Status</div>
                    </div>
                    {orders.map((order)=>(
                        <div key={order.id || order.orderId || order.timestamp} style={historyStyles.orderCard}>
                        <div key={order.id} style={historyStyles.tableRow}>
                            <div style={historyStyles.hashCol}>
                                #{order.orderHash}
                            </div>
                            <div style={historyStyles.timestampCol}>
                                {order.timestamp}
                            </div>
                            <div style={historyStyles.priceCol}>
                                ${order.total}
                            </div>
                            <div style={historyStyles.statusCol}>
                                <span style={{
                                    ...historyStyles.statusBadge,
                                    backgroundColor:order.status === 'Dispatched' ? '#065f46':'#7d563d',
                                    color:order.status === 'Dispatched' ? '#1e352c':'#534523'
                                }}>
                                    {order.status}
                                </span>
                            </div>
                        </div>

                        {order.items && order.items.length > 0 && (
                            <div style={historyStyles.itemsBreakdown}>
                                <div style={historyStyles.breakdownTitle}> Item Manifesto Breakdown:</div>
                                {order.items.map((item,idx) =>(
                                    <div key={item.id || idx} style={historyStyles.itemDetailLine}>
                                        <span style={historyStyles.detailName}> 🟢 {item.name}</span>
                                        <span style={historyStyles.detailQtyPrice}>
                                            {item.quantity || 1} x ${item.price}
                                            <span style={{color: '#64748b'}}>(${(item.quantity||1)*item.price})</span>
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
        </div>
    </div>
    )
};

const historyStyles={
    container: {
        backgroundColor: '#493852',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column'
    },
    title:{
        color: '#6d5050',
        marginTop: 0,
        marginBottom:'20px',
        fontSize: '16px'
    },
    emptyMsg:{
        color: '#633232',
        margin: 0,
        fontSize: '16px'
    },
    tableWrapper:{
        display:'flex',
        flexDirection:'column',
        width:'100%',
        border:'1px solid #1e1b4b',
        borderRadius:'6px',
        overflow:'hidden'
    },
    tableHeader:{
        overflow:'hidden',
        fontSize: '14px',
        padding: '14px 16px',
        borderRadius: '4px',
        backgroundColor: '#0d8765',
        color: '#4a6077',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    orderCard:{
        borderBottom: '1px solid #383766',
        backgroundColor: '#1e1b4b'
    },
    tableRow:{
        backgroundColor: '#2c146e',
        borderBottom:'1px solid #7f7490',
        alignItems: 'center',
        display: 'flex',
        padding: '14px 16px',
        justifyContent: 'space-between',
        transition: 'transform 0.2s'
    },
    hashCol:{
        flex:2,
        fontFamily:'monospace',
        color:'#5a1a93',
        fontsize:'13px'
    },
    timestampCol:{
        flex:2,
        fontFamily:'monospace',
        color:'#23083b',
        fontsize:'13px'
    },
    priceCol:{
        flex:1.5,
        fontFamily:'monospace',
        color:'#5c466f',
        fontsize:'13px'
    },
    statusCol:{
        flex:1,
        textAlign:'right'
    },
    statusBadge:{
        padding:'4px 10px',
        borderRadius:'12px',
        fontSize:'11px',
        fontWeight:'bold',
        display:'inline-block'
    },
    itemsBreakdown:{
        fontSize: '14px',
        padding: '2px 6px',
        borderTop: '4px',
        backgroundColor: '#0d8765',
        display: 'flex',
        justifyContent: 'space-between',
        gap:'6px',
        flexDirection: 'column'
    },
    breakdownTitle:{
        fontSize:'12px',
        color:'#2259a7',
        fontWeight:'bold',
        marginBottom:'4px'
    },
    itemDetailLine:{
        display:'flex',
        justifyContent:'space-between',
        fontSize:'13px',
        padding:'2px 0'
    },
    detailName:{
        color:'#e2e8f0'
    },
    detailQtyPrice:{
        color:'#94a3b8',
        fontFamily:'monospace'
    }
}