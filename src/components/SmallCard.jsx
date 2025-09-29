import React from 'react'

const SmallCard = (props) => {
    return (
            <article>
                <svg width="70" height="77" viewBox="0 0 70 77" fill="none"
                    xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M0 10.978C0 5.45518 4.47715 0.978027 10 0.978027H60C65.5229 0.978027 70 5.45518 70 10.978V66.978C70 72.5009 65.5229 76.978 60 76.978H10C4.47715 76.978 0 72.5009 0 66.978V10.978Z"
                        fill="#B6D7FF" />
                    <g clip-path="url(#clip0_49789_3029)">
                        <g clip-path="url(#clip1_49789_3029)">
                            <path
                                d="M34.9909 27.1963C28.0159 21.0956 19.1472 26.4558 19.0018 33.7225C18.9647 35.5744 19.4993 37.3783 20.5634 39.0414H27.4607L28.6874 36.9966C29.0437 36.403 29.9057 36.3839 30.2821 36.9757L32.8705 41.0431L36.6435 33.078C36.9726 32.383 37.9532 32.3609 38.3161 33.0349L41.5503 39.0414H49.4184C55.2468 29.9321 43.7279 19.5547 34.9909 27.1963Z"
                                fill="#0061FF" />
                            <path
                                d="M40.1656 40.4232L37.5448 35.556L33.8387 43.3797C33.5234 44.0454 32.5961 44.1032 32.2007 43.4817L29.5152 39.2619L28.7957 40.461C28.6263 40.7434 28.3212 40.9161 27.9919 40.9161H22.0469C22.2332 41.1112 21.24 40.1199 34.3302 53.1423C34.6958 53.5061 35.2868 53.5062 35.6525 53.1423C48.5412 40.3203 47.7498 41.1108 47.9358 40.9161H40.9909C40.646 40.9162 40.329 40.7268 40.1656 40.4232Z"
                                fill="#0061FF" />
                        </g>
                    </g>
                    <defs>
                        <clipPath id="clip0_49789_3029">
                            <rect width="32" height="32" fill="white"
                                transform="translate(19 22.978)" />
                        </clipPath>
                        <clipPath id="clip1_49789_3029">
                            <rect width="32" height="28.8744" fill="white"
                                transform="translate(19 24.5408)" />
                        </clipPath>
                    </defs>
                </svg>
                <h3 class="heading_1">{props.heading_1}</h3>
                <svg width="50" height="3" viewBox="0 0 50 3" fill="none"
                    xmlns="http://www.w3.org/2000/svg">
                    <rect y="0.978027" width="50" height="2" fill="#E74040" />
                </svg>
                <p class="paragraph_1">{props.paragraph_1}</p>
            </article>
    )
}

export default SmallCard