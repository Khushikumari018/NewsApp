import React,{useEffect, useState} from 'react'
import NewsItem from './NewsItem'

const News = (props) => {
const [data,setData] = useState([]);
useEffect(()=>{
  fetch(`https://newsapi.org/v2/top-headlines?category=${props.category}&pageSize=10&apiKey=299bc05ee3b54d7fa0c963cd21fa34ae`)
  .then((response)=>response.json())
  .then((result)=>setData(result.articles))
  .catch((error)=>console.log(error))

})
  return (
    <div className="container my-3">
    <h2 className="text-center">GlobalNews- Top Headlines</h2>
    <div className="row m-5">
     {data.map((element)=>{
      return <div className="col-md-4" key={element.url}>
            <NewsItem title={element.title} description={element.description} url={element.url} imageUrl={element.urlToImage}/>
        </div>
     })}
    </div>
    </div>
  )
}

export default News