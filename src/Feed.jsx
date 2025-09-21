import { Avatar } from '@mui/material'
import React, { useEffect, useState } from 'react'
import './Feed.css'
import InputOption from './InputOption'
import ImageIcon from '@mui/icons-material/Image';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CalendarViewDayIcon from '@mui/icons-material/CalendarViewDay';
import Post from './Post';
import { db } from './firebase';
import firebase from 'firebase/compat/app';
import { collection, addDoc, onSnapshot, serverTimestamp, query, orderBy } from "firebase/firestore";
import { useSelector } from 'react-redux';
import { selectUser } from './features/userSlice';
import FlipMove from 'react-flip-move';

function Feed() {

    const [posts, setPosts] = useState([]);
    const [input, setInput] = useState('');
    const user = useSelector(selectUser);   

    useEffect(()=>{

        const postsQuery = query(
        collection(db, "posts"),
        orderBy("timestamp", "desc")
        );

        const unsubscribe = onSnapshot(postsQuery, (snapshot) => {
        setPosts(
            snapshot.docs.map(doc => ({
                id: doc.id,
                data: doc.data()
            }))
        );
    });
        return unsubscribe;
    },[])

    const handlePost= async(event)=>{
        event.preventDefault();
         await addDoc(collection(db, 'posts'), {
            name: user.displayName,
            description: user.email,
            message: input,
            photoUrl: '',
            timestamp: serverTimestamp()
        });
        setInput('');
    }

  return (
    <div className='feed'>
        <div className="feed_inputContainer">
            <div className="feed_inputDisplay">
                <Avatar className='feed_avatar'/>
                <div className="feed_input">
                    <form>
                        <input value={input} onChange={(e)=>setInput(e.target.value)} type="text" placeholder='Start a post'/>
                        <button type='submit' onClick={handlePost}>send</button>
                    </form>
                </div>
            </div>
            <div className="feed_inputOption">
                <InputOption Icon={ImageIcon} title="Media" color="#7085f9"/>
                <InputOption Icon={CalendarMonthIcon} title="Event" color="#c37d16"/>
                <InputOption Icon={CalendarViewDayIcon} title="Write Article" color="#e06847"/>
            </div>
        </div>

        <hr className='hr_tag' />

        {/*POSTS*/}
        <FlipMove>
            {
                posts.map(({ id, data})=>(
                    <Post 
                        key={id}
                        id = {id}
                        name={data.name}
                        description={data.description}
                        message={data.message}
                        photoUrl={data.photoUrl}
                    />
                ))
            }
        </FlipMove>
    </div>
  )
}

export default Feed
