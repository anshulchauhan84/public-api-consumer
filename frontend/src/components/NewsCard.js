function NewsCard({ article }) {
    const handleClick = () => {
        window.open(article.url, "_blank", "noopener,noreferrer");
    };

    return (
        <article
            className="news-card clickable"
            onClick={handleClick}
            role="link"
            tabIndex="0"
            onKeyDown={(e) => {
                if (e.key === "Enter") handleClick();
            }}
        >
            {article.urlToImage && (
                <img src={article.urlToImage} alt={article.title} />
            )}

            <div className="content">
                <h3>{article.title}</h3>
                <p>{article.description}</p>

                <span className="read-more">Read more →</span>
            </div>
        </article>
    );
}

export default NewsCard;
