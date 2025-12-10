import React from 'react'
import "./Grid.css"
import { useEffect,useState} from 'react';
import { useLocation } from 'react-router-dom';
const Grid = (props) => {
  let category=props.cat;
  const [ans,setAns]=useState({});
  const [status,set]=useState(false);
  const [page,setPage]=useState(1);
  let location=useLocation();
  useEffect(() => {
  const fetchData = async () => {
   await set(false)
   setPage(1);
    let a = await fetch(`
https://newsapi.org/v2/top-headlines?category=${category}&apiKey=55a32b4b2f584e92a427a0f15f339fb5&page=${page}&country=us`
);
    let b = await a.json();
   await setAns(b);
    await set(true)
  };

  fetchData(); 
}, [location]);

useEffect(() => {
  const fetchData = async () => {
   await set(false)
    let a = await fetch(`
https://newsapi.org/v2/top-headlines?category=${category}&apiKey=55a32b4b2f584e92a427a0f15f339fb5&page=${page}&country=us`
);
    let b = await a.json();
   await setAns(b);
    await set(true)
  };

  fetchData(); 
}, [page]);
let handle1=(e)=>{
if(page!=1)
{
setPage(page-1);
}
};
let handle2=(e)=>{
let m=Math.ceil(ans.totalResults/20);
if(page<m)
{
  setPage(page+1);
}
};
  return (
    <>
    <button type="button" class="btn btn-danger" onClick={handle1}>Previous</button>
    <button type="button" class="btn btn-danger" onClick={handle2}>Next</button>
    <div className="box2">
      {
        (status!==true)? (
          <div style={{margin:'0px 550px'}}>
          <div class="spinner-border m-5" role="status">
  <span class="visually-hidden">Loading...</span>
  </div>
</div>
        ):
       (ans.articles).map(
      (key)=>{
       return (
      <div className="card" style={{width:"18rem"}}>
  <img src={key.urlToImage} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">{key.title}</h5>
    <p className="card-text">{key.content}</p>
    <a href={key.url} className="btn btn-primary">Read Journal...</a>
  </div>
</div>
        )
      }
      )
    }
    </div>
    </>
  )
}

export default Grid
