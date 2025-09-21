import React, { forwardRef, useState, useEffect } from 'react'
import './Post.css'
import { Avatar } from '@mui/material'
import InputOption from './InputOption'
import ThumbUpOffAltIcon from '@mui/icons-material/ThumbUpOffAlt';
import CommentIcon from '@mui/icons-material/Comment';
import RepeatIcon from '@mui/icons-material/Repeat';
import SendIcon from '@mui/icons-material/Send';
import { db } from './firebase'
import { doc, updateDoc, arrayUnion, arrayRemove } from "firebase/firestore"
import { collection, addDoc, onSnapshot, serverTimestamp, query, orderBy } from "firebase/firestore";
import { useSelector } from 'react-redux';
import { selectUser } from './features/userSlice';
import FlipMove from 'react-flip-move';
import { Key } from '@mui/icons-material';
import Comment from './Comment';


const Post = forwardRef(({id, name, description, message, photoUrl}, ref) => {
  const user = useSelector(selectUser);
  const [comments, setComments] = useState([]);
  const [likes, setLikes] = useState([])
  const [showCommentBox, setShowCommentBox] = useState(false)
  const [input_comments, setInput_comment] = useState('')

   useEffect(() => {
    const unsub = onSnapshot(doc(db, "posts", id), (docSnap) => {
      if (docSnap.exists()) {
        setLikes(docSnap.data().likes || [])
      }
    })
    return () => unsub()
  }, [])

  const toggleLike = async () => {
    const postRef = doc(db, "posts", id)

    if (likes.includes(user.uid)) {
      // Unlike
      await updateDoc(postRef, {
        likes: arrayRemove(user.uid)
      })
    } else {
      // Like
      await updateDoc(postRef, {
        likes: arrayUnion(user.uid)
      })
    }
  }

  useEffect(() => {
  const commentsQuery = query(
    collection(db, "posts", id, "comments"),
    orderBy("timestamp", "desc")
  );

  const unsubscribe = onSnapshot(commentsQuery, (snapshot) => {
    setComments(
      snapshot.docs.map((doc) => ({
        id: doc.id,
        data: doc.data(),
      }))
    );
  });

  return unsubscribe;
}, [id]);

  
  const handleComments = async (event) => {
  event.preventDefault();
  await addDoc(collection(db, "posts", id, "comments"), {
    name: user.displayName,
    description: user.email,
    message: input_comments,
    timestamp: serverTimestamp(),
  });
  setInput_comment('');
};


  return (
    <div ref={ref} className='post'>
      <div className="post_header">
        <Avatar className='post_avatar'>{name[0]}</Avatar>
        <div className="post_info">
            <h3>{name}</h3>
            <p>{description}</p>
        </div>
      </div>

      <div className="post_body">
        <p>{message}</p>
      </div>

      <div className="post_buttons">

        <div onClick={toggleLike}>
          <InputOption Icon={ThumbUpOffAltIcon} title= {`Like (${likes.length})`} color={likes.includes(user.uid) ? "blue" : "gray"}/>
        </div>

        <div onClick={() => setShowCommentBox(!showCommentBox)}>
          <InputOption Icon={CommentIcon} title= "Comment"/>
        </div>
  
        <InputOption Icon={RepeatIcon} title= "Repost"/>
        <InputOption Icon={SendIcon} title= "Send"/>
      </div>

      {
      showCommentBox && (
        <div className="comment_dropdown">
            <Avatar className='avatar'/>
            <div className="comment_input">
               <form>
                <input type="text" value={input_comments} onChange={(e)=>setInput_comment(e.target.value)} 
                placeholder="Add a comment" className="comment_input" />
                <button type='submit' onClick={handleComments}>send</button>
              </form>
            </div>
         
        </div>
      )}

      <FlipMove>
        {
          comments.map(({ id, data})=>(
            <Comment 
              key={id}
              id = {id}
              name={data.name}
              description={data.description}
              message={data.message}
            />
          ))
        }
      </FlipMove>

    </div>
  )
})

export default Post
