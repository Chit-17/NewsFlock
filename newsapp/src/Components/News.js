import React, {useEffect, useState} from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";

const SkeletonLoader = () => {
  return (
    <div className="container content-wrapper">
      <div className="row">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div className="col-md-4 my-3" key={i}>
            <div className="skeleton-card">
              <div className="skeleton-shimmer">
                <div className="skeleton-img"></div>
                <div className="skeleton-title"></div>
                <div className="skeleton-text"></div>
                <div className="skeleton-text" style={{ width: '60%', margin: '10px 20px' }}></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const News = (props)=>{
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalResults, setTotalResults] = useState(0)
  const [savedUrls, setSavedUrls] = useState(new Set())
  const [userName, setUserName] = useState("")

  const capitalizeFirstLetter = (string)=> {
      return string.charAt(0).toUpperCase() + string.slice(1);
  }

const fetchSavedUrls = async () => {
  if (localStorage.getItem('token')) {
    try {
      const response = await fetch("http://localhost:5000/api/articles/saved", {
        headers: {
          'auth-token': localStorage.getItem('token')
        }
      });
      const data = await response.json();
      if (Array.isArray(data)) {
        setSavedUrls(new Set(data.map(art => art.url)));
      }
    } catch (e) {
      console.error("Error loading bookmarks: ", e);
    }

    try {
      const userResp = await fetch("http://localhost:5000/api/auth/getuser", {
        method: 'POST',
        headers: {
          'auth-token': localStorage.getItem('token')
        }
      });
      const userData = await userResp.json();
      if (userData && userData.name) {
        setUserName(userData.name);
      }
    } catch (err) {
      console.error("Error loading profile info: ", err);
    }
  }
};

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';
};

const updateNews = async ()=> {
  props.setProgress(10);
  const isSearch = props.category === 'search';
  const url = isSearch 
    ? `https://newsapi.org/v2/everything?q=${props.searchQuery}&apiKey=f7877a3fbb104dbf839b49afe96f81bd&page=${page}&pageSize=${props.pageSize}`
    : `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=f7877a3fbb104dbf839b49afe96f81bd&page=${page}&pageSize=${props.pageSize}`;
  
  let data = await fetch(url);
  props.setProgress(30);
  let parsedData = await data.json()  
  props.setProgress(70);
  if (parsedData && parsedData.articles) {
    setArticles(parsedData.articles)
    setTotalResults(parsedData.totalResults)
  }
  setLoading(false)
  props.setProgress(100);
}


  useEffect(() => {
    document.title = props.category === 'search' 
      ? `Search: ${props.searchQuery} - NewsFlock`
      : `${capitalizeFirstLetter(props.category)} - NewsFlock`;
    updateNews();
    fetchSavedUrls();
    // eslint-disable-next-line
  }, [props.category, props.searchQuery])


// const handlePrevClick = async () => {
//     setPage(page-1)
//     updateNews();
// }

// const handleNextClick = async () => { 
//   setPage(page+1)
//   updateNews()
// }

const fetchMoreData = async () => {   
  const isSearch = props.category === 'search';
  const url = isSearch
    ? `https://newsapi.org/v2/everything?q=${props.searchQuery}&apiKey=f7877a3fbb104dbf839b49afe96f81bd&page=${page+1}&pageSize=${props.pageSize}`
    : `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=f7877a3fbb104dbf839b49afe96f81bd&page=${page+1}&pageSize=${props.pageSize}`;
  setPage(page+1) 
  let data = await fetch(url);
  let parsedData = await data.json()
  if (parsedData && parsedData.articles) {
    setArticles(articles.concat(parsedData.articles))
    setTotalResults(parsedData.totalResults)
  }
};

    const isSearch = props.category === 'search';
    const headingText = isSearch 
      ? `Search Results for "${props.searchQuery}"`
      : `NewsFlock - Top ${capitalizeFirstLetter(props.category)} Headlines`;

    if (loading) {
      return (
        <div className="content-wrapper">
          {userName && !isSearch && (
            <div className="greeting-header">
              {getGreeting()}, {userName} 👋
            </div>
          )}
          <h1 className="category-title">
            {headingText}
          </h1>
          <SkeletonLoader />
        </div>
      );
    }

    return (
      <div className="content-wrapper">
        {userName && !isSearch && (
          <div className="greeting-header">
            {getGreeting()}, {userName} 👋
          </div>
        )}
        <h1 className="category-title">
          {headingText}
        </h1>
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length !== totalResults}
          loader={<div className="spinner-container"><div className="spinner-ring"></div></div>}
        > 
          <div className="container">
            <div className="row">
              {articles.map((element) => {
                return (
                  <div className="col-md-4" key={element.url}>
                    <NewsItem 
                      title={element.title ? element.title : ""} 
                      description={element.description ? element.description : ""} 
                      imageUrl={element.urlToImage} 
                      newsUrl={element.url} 
                      author={element.author} 
                      date={element.publishedAt} 
                      source={element.source.name} 
                      isBookmarked={savedUrls.has(element.url)}
                    />
                  </div>
                );
              })}
            </div>
          </div> 
        </InfiniteScroll>
      </div>
    )
}                      

News.defaultProps = {
  country: 'us',
  pageSize: 8,
  category: 'general',
}

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
  }

export default News
