import React, { useState } from 'react'
import './Main.css'
import sunny from '../../img/sunny.jpg'



function Main() {

    const[likes, setLikes] = useState(0)


  return (
    <div>
        <div className="card">
        <img src={sunny} alt="foto" />
        <h2>Joao</h2>
        <p className='descricao'>Dev em aprendizado do SENAI, curso: TI</p>
        <button onClick={ () => setLikes(likes + 1)}>
            <p className='botao-likes'>💓like {likes}</p>
        </button>
        
        </div>
    </div>
  )
}

export default Main