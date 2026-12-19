import { useState } from "react";


export default function Picture() {
    const [display, setDisplay] = useState(false)

    function handleClick() {
        setDisplay(!display)
    }

    let backgroundClassName = 'background';
    let pictureClassName = 'picture';
    if (isActive) {
        pictureClassName += ' picture--active';
    } else {
        backgroundClassName += ' background--active';
    }

    return (
        <div className={backgroundClassName}>
            <img
                className="picture"
                alt="Rainbow houses in Kampung Pelangi, Indonesia"
                src="https://i.imgur.com/5qwVYb1.jpeg"
                onClick={handleClick}
            />
        </div>
    );
}
