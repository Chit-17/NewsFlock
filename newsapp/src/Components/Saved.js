import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem'

const Saved = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchSavedArticles = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/articles/saved", {
                method: 'GET',
                headers: {
                    'auth-token': localStorage.getItem('token')
                }
            });
            const data = await response.json();
            if (Array.isArray(data)) {
                setArticles(data);
            }
            setLoading(false);
        } catch (error) {
            console.error("Error fetching saved articles: ", error);
            setLoading(false);
        }
    };

    useEffect(() => {
        document.title = "Saved Articles - NewsFlock";
        fetchSavedArticles();
    }, []);

    const handleUnsave = async (url) => {
        try {
            const response = await fetch("http://localhost:5000/api/articles/unsave", {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'auth-token': localStorage.getItem('token')
                },
                body: JSON.stringify({ url })
            });
            const json = await response.json();
            if (json.success) {
                // Filter out the unsaved article from state
                setArticles(articles.filter(article => article.url !== url));
            }
        } catch (error) {
            console.error("Error unsaving article: ", error);
        }
    };

    if (loading) {
        return (
            <div className="content-wrapper text-center">
                <div className="spinner-container">
                    <div className="spinner-ring"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="content-wrapper">
            <h1 className="category-title">Your Saved Articles</h1>
            <div className="container">
                {articles.length === 0 ? (
                    <div className="text-center my-5" style={{ color: 'var(--text-secondary)' }}>
                        <h3 className="mb-3">No saved articles yet</h3>
                        <p>Explore the categories and save articles to read them later.</p>
                    </div>
                ) : (
                    <div className="row">
                        {articles.map((element) => {
                            return (
                                <div className="col-md-4" key={element.url}>
                                    <NewsItem 
                                        title={element.title} 
                                        description={element.description} 
                                        imageUrl={element.urlToImage} 
                                        newsUrl={element.url} 
                                        author={element.author} 
                                        date={element.publishedAt} 
                                        source={element.source}
                                        isBookmarked={true}
                                        onBookmarkToggle={() => handleUnsave(element.url)}
                                    />
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Saved;
