import React from 'react';

export default function OrderHistory({orders}){
    return(
        <div style={historyStyles.container}>
            <h2 style={historyStyles.title}>Historical Transaction Logs</h2>
            {orders.length === 0 ?(
                <p style={historyStyles.emptyMsg}>
                    No past transactions recorded in this system node profile.
                </p>
            ):(
                <div style={historyStyles.tableWrapper}>
                    <div style={historyStyles.tableHeader}>
                        <div style={{flex:2}}>Order Hash String Id</div>
                        <div style={{flex:1.5}}>Timestamp</div>
                        <div style={{flex:1}}>Metrics</div>
                        <div style={{flex:1}}>Total Value</div>
                        <div style={{flex:1, textAlign:'right'}}>Status</div>
                    </div>
                    {orders.map((order)=>(
                        <div key={order.id} style={historyStyles.tableRow}>
                            <div style={historyStyles.hashCol}>
                                #{order.orderHash}
                            </div>
                            <div style={historyStyles.dateCol}>
                                {order.date}
                            </div>
                            <div style={historyStyles.priceCol}>
                                {order.itemCount}items
                            </div>
                            <div style={historyStyles.statusCol}>
                                ${order.totalAmount}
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
                    ))}
                </div>
            )}
        </div>
    )
};

const historyStyles={
    container: {
        backgroundColor: '#090514',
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
        padding: '2px 6px',
        borderRadius: '4px',
        backgroundColor: '#312e81',
        color: '#4a6077',
        display: 'flex',
        alignItems: 'center',
        flexDirection:'column'
    },
    tableRow:{
        backgroundColor: '#1e1b4b',
        borderBottom:'1px solid #4c1d95',
        alignItems: 'center',
        display: 'flex',
        padding: '14px 16px',
        justifyContent: 'space-between',
        transition: 'transform 0.2s'
    },
    hashCol:{
        flex:2,
        fontFamily:'monospace',
        color:'#2f2736',
        fontsize:'13px'
    },
    dateCol:{
        flex:1.5,
        fontFamily:'monospace',
        color:'#23083b',
        fontsize:'13px'
    },
    metricCol:{
        flex:1,
        fontFamily:'monospace',
        color:'#4f2971',
        fontsize:'13px'
    },
    priceCol:{
        flex:1,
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
    }
}