import React from 'react'
import { usePost } from '../hooks/usePost'

const Post = ({ user, post, loading, handleLike, handleUnLike}) => {

  const profileImage = user?.profileImage || "https://ik.imagekit.io/hnoglyswo0/avatar-gender-neutral-silhouette-vector-600nw-2470054311.webp"
  const username = user?.username || "Unknown"

  return (
    <div className="posts">
                <div className="user">
                    <img src={profileImage} alt="" />
                    <p>{username}</p>
                </div>
                <img src={post.imgUrl} alt="" />
                <div className="icons">
                    <div className="left">
                        <div><i 
                        className={`ri-heart-line ${post.isLiked ? "like" : ""}`}
                        onClick={() => {post.isLiked ? handleUnLike(post._id) : handleLike(post._id)}}>
                        </i></div>
                        <div><i className="ri-chat-1-line"></i></div>
                        <div><i className="ri-share-line"></i></div>
                    </div>
                    <div className="right">
                        <div><i className="ri-bookmark-line"></i></div>
                    </div>
                </div>
                <div className="bottom">
                    <p className='caption'>{post.caption}</p>
                </div>
    </div>
  )
}

export default Post