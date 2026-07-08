import React,{useEffect,useState} from 'react'
import Style from '../css/MainBox.module.css'

const MainBox = () => {
  const [state, setState] = useState([]);
  async function apiData(){
    const params={
      part:"snippet,statistics",
      chart:"mostpopular",
      maxResults:30,
      regionCode:"IN",
      key:import.meta.env.VITE_YOUTUBE_API_KEY
    }

    let fetchData=fetch(`https://www.googleapis.com/youtube/v3/videos?${new URLSearchParams(params)}`)
    let res=await fetchData;
    let data=await res.json();
    console.log(data.items);
    setState(data.items);

  }
  useEffect(()=>{
    apiData()
  },[]);
  return (
    <main className={Style.main}>
      {
        state?.map((data)=>{
          return(
            <>
            <article className={Style.article}>
              <div>
                <img src={data.snippet.thumbnails.standard.url} alt={data.snippet.title}/>
              </div>
              <div>
                <h2>{data.snippet.title.slice(0,50)}</h2>
              </div>
              <div>
                <h2>{data.snippet.channelTitle}</h2>
              </div>
            </article>
            </>
          )
        })
      }

    </main>
  )
}

export default MainBox