import React from 'react'

const DESTINATIONS = [
    {
        id: 1,
        country: 'Japan — Kyoto',
        region: 'Asia',
        highlight: 'Fushimi Inari, traditional temples, seasonal cherry blossoms',
        reason: 'I want to experience traditional tea houses, shrines, and tranquil gardens.'
    },
    {
        id: 2,
        country: 'Iceland — Reykjavik & South Coast',
        region: 'Europe',
        highlight: 'Glaciers, waterfalls, Northern Lights, black-sand beaches',
        reason: 'To see dramatic landscapes and chase the Northern Lights.'
    },
    {
        id: 3,
        country: 'Peru — Machu Picchu',
        region: 'South America',
        highlight: 'Ancient Inca ruins and Andean mountain treks',
        reason: 'To hike the Inca Trail and explore pre-Columbian history.'
    },
    {
        id: 4,
        country: 'New Zealand — South Island',
        region: 'Oceania',
        highlight: 'Fiords, mountains, adventure sports',
        reason: 'For epic outdoor adventures and dramatic scenery.'
    }
]

export default function Destinations() {
    return (
        <section id="destinations" className="card">
            <h2>Destinations</h2>
            <div className="dest-grid">
                {DESTINATIONS.map(dest => (
                    <article key={dest.id} className="dest">
                        <h3>{dest.country}</h3>
                        <p><strong>Region:</strong> {dest.region}</p>
                        <p><strong>Main attraction:</strong> {dest.highlight}</p>
                        <p className="reason">{dest.reason}</p>
                    </article>
                ))}
            </div>
        </section>
    )
}