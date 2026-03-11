import { createContext, useState, useEffect, use } from "react";

export const PostContext = createContext();

export const PostProvider = ({ children }) => {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetch("https://jsonplaceholder.typicode.com/posts")
            .then((res) => res.json())
            .then((data) => {
                setPosts(data);
                setLoading(false);
            });
        }, 5000);
        return () => clearTimeout(timer);
    }, []);

    const removePost = (id) => {
        setPosts((prev) => prev.filter((post) => post.id !== id));
    };

    return (
        <PostContext.Provider value={{ posts, loading, removePost }}>
            {children}
        </PostContext.Provider>
    );
};

export const usePosts = () =>
use(PostContext);
