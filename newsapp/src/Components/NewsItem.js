import React, { useState, useEffect } from 'react'

const NewsItem = (props)=> {
    let { title, description, imageUrl, newsUrl, author, date, source } = props;
    const [isSavedState, setIsSavedState] = useState(props.isBookmarked || false);

    useEffect(() => {
        setIsSavedState(props.isBookmarked || false);
    }, [props.isBookmarked]);

    const handleBookmarkClick = async (e) => {
        e.preventDefault();
        if (!localStorage.getItem('token')) {
            alert("Please login to save articles");
            return;
        }

        // If parent has a custom handler, delegate
        if (props.onBookmarkToggle) {
            props.onBookmarkToggle(newsUrl, !isSavedState);
            return;
        }

        try {
            const url = isSavedState ? "http://localhost:5000/api/articles/unsave" : "http://localhost:5000/api/articles/save";
            const method = isSavedState ? "DELETE" : "POST";
            const body = isSavedState 
                ? JSON.stringify({ url: newsUrl })
                : JSON.stringify({
                    title,
                    description,
                    url: newsUrl,
                    urlToImage: imageUrl,
                    publishedAt: date,
                    author,
                    source
                });

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'auth-token': localStorage.getItem('token')
                },
                body
            });
            const data = await response.json();
            if (data.success || response.ok) {
                setIsSavedState(!isSavedState);
            }
        } catch (error) {
            console.error("Error saving/unsaving article: ", error);
        }
    };

    return (
        <div className="my-3">
            <div className="news-card">
                <div className="news-card-img-wrapper">
                    <span className="badge-source">{source}</span>
                    <img 
                        src={!imageUrl ? "https://fdn.gsmarena.com/imgroot/news/21/08/xiaomi-smart-home-india-annoucnements/-476x249w4/gsmarena_00.jpg" : imageUrl} 
                        className="news-card-img" 
                        alt="news" 
                    />
                </div>
                <div className="news-card-body">
                    <h5 className="news-card-title">{title}</h5>
                    <p className="news-card-description">{description}</p>
                    <div className="news-card-meta">
                        <small className="text-muted">
                            By {!author ? "Unknown" : author} on {new Date(date).toGMTString()}
                        </small>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                        <a rel="noreferrer" href={newsUrl} target="_blank" className="news-card-btn">
                            Read More
                        </a>
                        <button 
                            className={`bookmark-btn ${isSavedState ? 'active' : ''}`} 
                            onClick={handleBookmarkClick}
                            title={isSavedState ? "Unsave Article" : "Save Article"}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
                                <path d="M5 3a2 2 0 0 0-2 2v16l9-5 9 5V5a2 2 0 0 0-2-2H5z" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NewsItem