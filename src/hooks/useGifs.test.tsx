import { act, renderHook } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { useGifs } from "./useGifs";
import * as gifActions from "../actions/get-gifs-by-query.action";



describe('useGifs', () => {

    test('should return default values and methods', () => {
        const { result } = renderHook(() => useGifs());


        expect(result.current.gifs.length).toBe(0);
        expect(result.current.searchTerms.length).toBe(0);
        expect(result.current.handleSearch).toBeDefined();



    })

    test('should return a list of gifs', async () => {
        //handleSearch
        const { result } = renderHook(() => useGifs());


        await act(async () =>
            // no desestructurar result current si no no funciona
            await result.current.handleSearch("tanjiro")
        );

        // console.log(gifs);


        expect(result.current.gifs.length).toBeGreaterThan(0);

    });

    test('should return a list of gifs when handleTermClicked is called', async () => {

        const { result } = renderHook(() => useGifs());

        await act(async () =>
            // no desestructurar result.current si no no funciona
            await result.current.handleOnTermClick("tanjiro")
        );

        expect(result.current.gifs.length).toBe(10);
    })

    test('should return a list of cached gifs', async () => {
        const { result } = renderHook(() => useGifs());

        await act(async () =>
            // no desestructurar result.current si no no funciona
            await result.current.handleOnTermClick("tanjiro")
        );

        expect(result.current.gifs.length).toBe(10);

        vi.spyOn(gifActions, 'getGifsByQuery')
            .mockRejectedValue(new Error("Error en la llamada"));

        await act(async () =>
            // no desestructurar result.current si no no funciona
            await result.current.handleOnTermClick("tanjiro")
        );

        expect(result.current.gifs.length).toBe(10);


    });

    test('should return no more than 8 previous terms', async () => {
        const { result } = renderHook(() => useGifs());

        vi.spyOn(gifActions, 'getGifsByQuery')
            .mockResolvedValue([]);

        await act(async () =>
            // no desestructurar result.current si no no funciona
            await result.current.handleSearch("tanjiro1")
        );
        await act(async () =>
            // no desestructurar result.current si no no funciona
            await result.current.handleSearch("tanjiro2")
        );
        await act(async () =>
            // no desestructurar result.current si no no funciona
            await result.current.handleSearch("tanjiro3")
        );
        await act(async () =>
            // no desestructurar result.current si no no funciona
            await result.current.handleSearch("tanjiro4")
        );
        await act(async () =>
            // no desestructurar result.current si no no funciona
            await result.current.handleSearch("tanjiro5")
        );
        await act(async () =>
            // no desestructurar result.current si no no funciona
            await result.current.handleSearch("tanjiro6")
        );
        await act(async () =>
            // no desestructurar result.current si no no fu nciona
            await result.current.handleSearch("tanjiro7")
        );
        await act(async () =>
            // no desestructurar result.current si no no funciona
            await result.current.handleSearch("tanjiro8")
        );
        await act(async () =>
            // no desestructurar result.current si no no funciona
            await result.current.handleSearch("tanjiro9")
        );

        expect(result.current.searchTerms.length).toBe(8);
        expect(result.current.searchTerms).toStrictEqual([
            'tanjiro9',
            'tanjiro8',
            'tanjiro7',
            'tanjiro6',
            'tanjiro5',
            'tanjiro4',
            'tanjiro3',
            'tanjiro2'
        ])




    })

})