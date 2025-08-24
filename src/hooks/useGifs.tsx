import { useRef, useState } from "react";
import type { Gif } from "../interfaces/gif";
import { getGifsByQuery } from "../actions/get-gifs-by-query.action";

// const gifCache: Record<string, Gif[]> = {}


export const useGifs = () => {
    const [searchTerms, setSearchTerms] = useState<string[]>([]);
    const [gifs, setGifs] = useState<Gif[]>([]);

    const gifCache = useRef<Record<string, Gif[]>>({});

    const handleOnTermClick = async (term: string) => {
        if (gifCache.current[term]) {
            setGifs(gifCache.current[term]);
            return;
        }
        const gifs = await getGifsByQuery(term);
        setGifs(gifs);
        gifCache.current[term] = gifs;
    }

    const handleSearch = async (query: string = "") => {
        query = query.trim();
        // ## Tarea: 
        // ### Implementar la función handleSearch que debe:

        // 1. Validar que el query **no esté vacío**
        if (query.length === 0) return;

        // 2. Convertir el **query a minúsculas y eliminar espacios** en blanco
        query = query.toLowerCase();

        // 3. **Evitar búsquedas duplicadas** verificando si el término ya existe en previousTerms ( si existe, no hacer nada )
        if (searchTerms.includes(query)) return;

        // 4. Actualizar previousTerms **agregando el nuevo término al inicio y limitando a 8 elementos** 
        // máximo, es decir no puede ser un arreglo de más de 8. previousTerms agregando el nuevo término al inicio y limitando a 8 elementos máximo, 
        // es decir no puede ser un arreglo de más de 8.

        // const currentTerms = searchTerms.slice(0, 7);
        // currentTerms.unshift(query);
        // setSearchTerms(currentTerms);

        setSearchTerms([query, ...searchTerms].splice(0, 8));

        const gifs = await getGifsByQuery(query);

        setGifs(gifs);
        gifCache.current[query] = gifs;

        // console.log(gifCache);



    }
    return {
        gifs,
        handleOnTermClick,
        handleSearch,
        searchTerms
    }
}
