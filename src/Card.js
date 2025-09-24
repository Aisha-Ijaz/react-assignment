import React from 'react'
import Button from './Button'

export default function Card(props) {
  return (
    <div className='card'>
      <img src={props.img} width={250} height={200} alt={props.title}/>
      <h4>{props.title}</h4>
      <p>{props.description}</p>
      <Button/>
    </div>
  )
}
