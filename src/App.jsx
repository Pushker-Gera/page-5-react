import React from 'react'
import HalfCard1 from './components/HalfCard1'
import { CardData } from './components/CardData'
import { SmallCardData } from './components/SmallCardData'
import SmallCard from './components/SmallCard'
import { SmallCardData2 } from './components/SmallCardData2'
import SmallCard2 from './components/SmallCard2'

const App = () => {
  return (
    <div class="container">
      <div class="row row-align-items">
        {CardData.map((card, i) => {
          return <div class="col-12 col-md-6" key={i}>
            <HalfCard1 heading={card.heading} paragraph={card.paragraph} text={card.text} />
          </div>
        }
        )}
        <div class="col-12 col-md-6">
          <div class="row row-align-items">
            <div class="col-12 col-sm-6">
              <div className='card'>
                {SmallCardData.map((card, i) => {
                  return <div className='small_card' key={i}>
                    <SmallCard heading_1={card.heading_1} paragraph_1={card.paragraph_1} />
                  </div>
                })}
              </div>
            </div>
            <div class="col-12 col-sm-6">
              {SmallCardData2.map((card, i) => {
                return <div className='card' key={i}>
                  <SmallCard2 heading_1={card.heading_1} paragraph_1={card.paragraph_1} />
                </div>
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App