import React, {useState} from 'react';
import BottomNavbar from '../components/bottomNavbar';
import SearchBar from '../components/searchBar';
import FilterBar from '../components/filterBar';
import PaginationControls from '../components/pagination';

export default function ProductComments({productId, productName, onBack}){
    const [comments, setComments] = useState([
        {id:1, user:'Dev_Alpha', text:'Clean execution, highly recommended system module', rating:5},
        {id:2, user:'Beta_Tester', text: 'Solid performance but power draw is a bit high', rating:4}
    ]);

    const [newComment, setNewComment]= useState('');
    const [newRating, setNewRating]= useState(5);

    const handleSubmit=(e)=>{
        e.preventDefault();
        if (!newComment.trim()) {return;}

        setComments([
            ...comments,
            {id:Date.now(), user: 'Current_User', text: newComment, rating: newRating}
        ]);
        setNewComment('');
        setNewRating(Int);
    }   

return (
    <div style={commStyles.container}>
        <button style={commStyles.backBtn} onClick={onBack}>⬅️ Return to Catolog</button>
        <h2 style={{color: '#6f4141'}}>User Audit Reviews (name: {productName})</h2>
    <div style={commStyles.list}>
        {comments.map(c => (
            <div key={c.id} style={commStyles.commentCard}>
                <div style={commStyles.header}>
                    <span style={commStyles.user}>{c.user}</span>
                    <span style={{color: '#fbbf24'}}>{'★'.repeat(c.rating)}</span>
                </div>
                <p style={commStyles.text}>{c.text}</p>
            </div>
        ))}
        </div>
        <form onSubmit={handleSubmit} style={commStyles.form}>
            <h3 style={{color: '#44295e', margin: '0 0 10px 0'}}>Write an audit log</h3>
            <select
            value={newRating}
            onChange={(e) => setNewRating(Number(e.target.value))}
            style={commStyles.select}>
                {[1,2,3,4,5].map(num => <option key={num} value={num}>{num}Stars</option>)}
            </select>
            <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder='Enter your product review data'
            rows='3'>
            </textarea>
            <button type='submit' style={commStyles.submitBtn}>Commit <Entry></Entry></button>
        </form>
    </div>
    );
};
const commStyles={
    container:{
        backgroundColor: '#261c4b',
        padding: '20px',
        borderRadius: '8px',
        border: '1px solid #36136b'
    },
    backBtn:{
        backgroundColor: '#3b0724',
        border: 'none',
        padding: '8px 14px',
        color: '#8b3a3a',
        cursor: 'pointer',
        marginBottom: '16px',
        borderRadius: '4px'
    },
    commentCard:{
        backgroundColor: '#1e1b4b',
        padding: '12px',
        borderRadius: '6px',
        marginBottom: '10px',
        borderLeft: '4px solid #391f50'
    },
    header:{
        display:'flex',
        justifyContent:'space-between',
        marginBottom:'6px'
    },
    user:{
        color:'#5d4079',
        margin:0,
        fontSize:'14px'
    },
    text:{
        color:'#35475d',
        margin:0,
        fontSize:'13px'
    },
    form:{
        marginTop:'24px',
        display:'flex',
        flexDirection:'column',
        gap:'10px'
    },
    select:{
        backgroundColor:'#0f172a',
        color:'#724c4c',
        padding:'6px',
        borderRadius:'4px',
        border:'1px solid #493757',
        resize:'none'
    },
    submitBtn:{
        backgroundColor:'#513680',
        border:'none',
        padding:'10px',
        color:'#623e3e',
        cursor:'pointer',
        borderRadius:'4px',
        fontWeight:'bold'
    }
}