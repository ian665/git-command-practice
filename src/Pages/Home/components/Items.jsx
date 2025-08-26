import React from 'react'

const Items = ({id, note, date, time, deleteData}) => {
  function deleteItem(){
    console.log("delete id ", id)
    return deleteData(function(prev){
      console.log("original data ", prev)
      return prev.filter(item =>item.id !== id)
    })
  }
  return (
    <div className='data'>
      <div>
        <p>{note}</p>
        <p>{`${date} ${time}`}</p>
      </div>
      <button className='delete' onClick={deleteItem}>刪除</button>
    </div>
  )
}

export default Items