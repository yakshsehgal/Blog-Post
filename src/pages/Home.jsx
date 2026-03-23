import React, { useEffect, useState } from 'react'
import appwriteService from "../appwrite/config";
import { Container, PostCard } from '../components'
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Home() {
    const [posts, setPosts] = useState([])
    const authStatus = useSelector((state) => state.auth.status)

    useEffect(() => {
        appwriteService.getPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, [])

    // ❌ Not logged in
    if (!authStatus) {
    return (
        <div className="w-full py-8 mt-4 text-center">
            <Container>
                <Link 
                  to="/login" 
                  className="text-2xl font-bold text-black hover:text-blue-500 hover:scale-105 transition-all duration-200 inline-block hover:underline"
                >
                    Login to read posts
                </Link>
            </Container>
        </div>
    )
}

    // ✅ Logged in but no posts
    if (posts.length === 0) {
        return (
            <div className="w-full py-8 mt-4 text-center">
                <Container>
                    <h1 className="text-2xl font-bold">
                        No posts available
                    </h1>
                </Container>
            </div>
        )
    }

    // ✅ Posts available
    return (
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                    {posts.map((post) => (
                        <div key={post.$id} className='p-2 w-1/4'>
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Home