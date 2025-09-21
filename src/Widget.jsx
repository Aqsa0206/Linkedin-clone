import React from 'react'
import './Widget.css'
import InfoIcon from '@mui/icons-material/Info';
function Widget() {
    
    const newsArticle = (heading, subtitle) =>{
        return(
            <div className="widget_article">
                <div className="widgetArticle_right">
                    <h4>{heading}</h4>
                    <p>{subtitle}</p>
                </div>
            </div>
        )
    }

  return (
    <div className='widget'>
        <div className="widget_content">
            <div className="widget_header">
                <h2>LinkedIn News</h2>
                <InfoIcon className='icon'/>
            </div>
            <p>Top stories</p>
        
            {newsArticle("Starmer's Downing Street reshuffle", "5h ago")}
            {newsArticle("East Midlands trials GPS rail tickets", "2h ago")}
            {newsArticle("Home prices drop despite projections", "6h ago")}
            {newsArticle("The rise of luxury bottled water?", "8h ago")}
            {newsArticle("Uk to supply Norway with warships", "5h ago")}
        </div>

    </div>
  )
}

export default Widget
