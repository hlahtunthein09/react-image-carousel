// backup
import { useState, useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'
// import "./Image_carousel_2.css";
import "./ImageCarouselTailwindCss.css";

const slidesData = [
    "mina_wallpaper_1.jpg",
    "mina_wallpaper_2.jpg",
    "mina_wallpaper_3.jpg",
    "mina_wallpaper_4.jpg",
    "mina_wallpaper_5.jpg",
    "mina_wallpaper_6.jpg",
];

function ImageCarousel() {
    const [slides, setSlides] = useState(slidesData);
    const [thumbnails, setThumbnails] = useState([
        slidesData[1],
        slidesData[2],
        slidesData[3],
        slidesData[4],
        slidesData[5],
        slidesData[0],
    ]);

    const [direction, setDirection] = useState(null);
    
    const timeoutRef = useRef(null);
    const autoRef = useRef(null);

    // SYNCHRONIZATION: Must match CSS animation duration
    const TIME_RUNNING = 2000; 
    const AUTO_NEXT = 7000;

    const showSlider = (type) => {
        // Prevent multiple clicks while animation is running
        if (direction) return; 

        setDirection(type);
        
        if (type === "next") {
            setSlides((prev) => [...prev.slice(1), prev[0]]);
            setThumbnails((prev) => [...prev.slice(1), prev[0]]);
        } else {
            setSlides((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
            setThumbnails((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
        }

        // Cleanup the direction class after animation finishes
        clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
            setDirection(null);
        }, TIME_RUNNING);
    };

    useEffect(() => {
        // If an animation is currently running, don't set a timer yet
        if (direction) return;

        autoRef.current = setTimeout(() => {
            showSlider("next");
        }, AUTO_NEXT);

        return () => clearTimeout(autoRef.current);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [direction]); // Dependency on direction ensures loop continues after animation

    return (
        <>
            <header>
                <nav>
                    <a href="#">Home</a>
                    <a href="#">Contacts</a>
                    <a href="#">Info</a>
                </nav>
            </header>

            {/* The logic relies on this class (direction) being present while the items are in their new order */}
            <div className={`carousel ${direction ?? ""}`}>
                <div className='list'>
                    {slides.map((img, i) => (
                        <div className="item" key={img}>
                            <img src={`${import.meta.env.BASE_URL}Images/${img}`} alt={`mina_wallpaper_${i}`} />
                            <div className="content">
                                <div className="author">HLA HTUN</div>
                                <div className="title">DESIGN SLIDER</div>
                                <div className="topic">MINA</div>
                                <div className="description">
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa veritatis esse sit magni labore reiciendis consectetur fugiat, ipsum ex facilis aut quasi minima praesentium, soluta doloribus ipsam ullam repellat repudiandae!
                                </div>
                                <div className="buttons">
                                    <button>SEE MORE</button>
                                    <button>SUBSCRIBE</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className='thumbnail'>
                    {thumbnails.map((img, i) => (
                        <div className="item" key={img}>
                            <img src={`${import.meta.env.BASE_URL}Images/${img}`} alt={`thumb_${i}`} />
                            <div className="content">
                                <div className="title">Name Slider</div>
                                <div className='description'>Description</div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="arrows">
                    <button onClick={() => showSlider("prev")}>
                        <FontAwesomeIcon icon={faChevronLeft} />
                    </button>
                    <button onClick={() => showSlider('next')}>
                        <FontAwesomeIcon icon={faChevronRight} />
                    </button>
                </div>

                {/* Restart animation key when direction changes to trigger the bar */}
                <div className='time' key={direction}></div>
            </div>
        </>
    )
}

export default ImageCarousel;