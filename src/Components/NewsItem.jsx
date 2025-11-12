import React from 'react'

const NewsItem = (prop) => {
  
  return (
    <div className="card" style={{width: "18rem"}}>
  <img src={prop.imageUrl} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">{prop.title}</h5>
    <p className="card-text">{prop.description}</p>
    <a href={prop.url} className="btn btn-dark">Read More</a>
  </div>
</div>
  )
}

export default NewsItem