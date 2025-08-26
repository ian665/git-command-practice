import React from 'react'
import { useState } from 'react'
import Edit from './components/Edit'
import List from './components/List'
import './index.css'
import { Link } from 'react-router-dom'

const Home = () => {
  const [items, setItems] = useState([])
  return (
    <div className='app'>
      <Edit add={setItems}/>
      <List listItems = {items} deleteData={setItems}/>
      <Link to="/Page1">Go to Page 1</Link>
      <br />
      <Link to="/Page2">Go to Page 2</Link>
    </div>
  )
}

export default Home