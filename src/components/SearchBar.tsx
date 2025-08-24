import { useEffect, useState } from "react";

interface Props {
    placeholder?: string;
    onQuerySearch: (term: string) => void;
}
export const SearchBar = ({ placeholder = "Buscar", onQuerySearch }: Props) => {

    const [query, setQuery] = useState("");

    useEffect(() => {

        const timeout = setTimeout(() => {
            onQuerySearch(query);
        }, 700);

        return () => {
            clearTimeout(timeout);
        }
    }, [query, onQuerySearch])


    const handleSearch = () => {
        onQuerySearch(query);
        setQuery("");
    }

    const handleOnKeyDown = (event: React.KeyboardEvent<HTMLInputElement>
    ) => {
        if (event.key === "Enter") {
            handleSearch();
        }
    }

    return (
        <div className="search-container">
            <input type="text"
                placeholder={placeholder}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleOnKeyDown} />
            <button onClick={handleSearch}>Buscar</button>
        </div>
    )
}
