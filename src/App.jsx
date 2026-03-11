import { useState } from 'react'
import {PostProvider} from './context/PostContext';
import PostList from './components/PostList';
import './index.css'
import './App.css'
function App() {

  return (
    <>
      <PostProvider>
        <div className='App'>
           <PostList />
        </div>
      </PostProvider>
    </>
  )
}

export default App
