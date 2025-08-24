import type { FC } from "react";
import type { Gif } from "../interfaces/gif";

interface Props {
    mockGifs: Gif[];
}

export const GifContainer: FC<Props> = ({ mockGifs }) => {
    return (
        <div className="gifs-container">
            {
                mockGifs.map(gif => (
                    <div key={gif.id} className="gif-card">
                        <img src={gif.url} alt={gif.title} />
                        <h3>{gif.title}</h3>
                        <p>
                            {gif.width}x{gif.height}
                        </p>
                    </div>
                ))
            }
        </div>)
}
