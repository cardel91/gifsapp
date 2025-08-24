import { CustomHeader } from "./components/CustomHeader"
import { GifContainer } from "./components/GifContainer"
import { PreviousSearches } from "./components/PreviousSearches"
import { SearchBar } from "./components/SearchBar"
// import { mockGifs } from "./data/gifs.mock"
import { useGifs } from "./hooks/useGifs"

export const GifsApp = () => {

    const { handleOnTermClick, handleSearch, gifs, searchTerms } = useGifs()

    return (
        <>
            <CustomHeader
                title="Buscardor de gifs"
                description="Descubra y comparta el gif perfecto" />

            <SearchBar
                onQuerySearch={handleSearch} />

            <PreviousSearches
                onLabelClick={handleOnTermClick}
                searches={searchTerms} />

            <GifContainer mockGifs={gifs} />
        </>
    )
}
