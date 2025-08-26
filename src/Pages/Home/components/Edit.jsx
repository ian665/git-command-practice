import React from 'react'
import { useState } from 'react'
import { v4 } from "uuid"

const Edit = ({add}) => {
  const [note, setNote] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  function noteChange(e){
    setNote(e.target.value)
  }
  function dateChange(e){
    setDate(e.target.value)
  }
  function timeChange(e){
    setTime(e.target.value)
  }
  
  console.log(note, date, time)
  function storeItems(){
    add(function(prevData){
      return [...prevData, {
        id: v4(), note, date, time
      }]
    })
  }

  return (
    <div>
      <h1>備忘錄</h1>
      <p>這是備忘錄的內容。</p>
      <input type='text' value={note} onChange={noteChange}></input>
      <p>日期</p>
      <input type="date" value={date} onChange={dateChange}/>
      <p>時間</p>
      <input type="time" value={time} onChange={timeChange}/>
      <button className='store' onClick={storeItems}>儲存</button>
    </div>
  )
}

export default Edit