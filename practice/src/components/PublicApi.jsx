import React, { useEffect, useState } from 'react'

function PublicApi() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setErrors] = useState(null)

    const fetchPosts = async() =>{

        setLoading(true)
        setErrors(null)

        try {
            const res = await fetch("https://jsonplaceholder.typicode.com/posts")
            if(!res.ok) throw new Error(`HTTP ${res.status}`)
            const data = await res.json()
            setPosts(data)
        } catch (error) {
            setErrors({
                status: error?.status || "unknowsn",
                message: error.message || "Something went wrongs"
            })
        }finally{
            setLoading(false)
        }


    }

    useEffect(() => {
        fetchPosts
    },[])
    if(loading) return <p>Loading...</p>
    if(error) return <p>{error}</p>

    return (
        <div>
            <ul>
                {posts.map((post, index) =>(
                    <div>
                        <li key={index}>{post}</li>
                    </div>
                ))}
            </ul>
        </div>
    )
}

export default PublicApi
