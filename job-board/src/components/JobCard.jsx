import React from 'react'

const JobCard = ({title, by, time, url}) => {
    return (
        <div className="item-card">
            <h2>
                <a href={url} target="_blank" rel="noopener noreferrer">
                    {title}
                </a>
            </h2>
            <span>By: {by} &bull; Posted on: {time}</span>
        </div>
    )
}

export default JobCard
