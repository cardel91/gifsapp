import { beforeEach, describe, expect, test, vi } from "vitest";
import { getGifsByQuery } from "./get-gifs-by-query.action";
import AxiosMockAdapter from 'axios-mock-adapter';
import { giphyApi } from "../api/giphy.api";
import { giphyResponseMock } from '../../test/mock/giphy.response.data'

describe('getGifsByQuery', () => {
    let mock = new AxiosMockAdapter(giphyApi);;

    beforeEach(() => {
        mock = new AxiosMockAdapter(giphyApi);
    });

    // test('should return a list of gifs', async () => {
    //     const gifs = await getGifsByQuery('goku');

    //     const [gif1] = gifs;

    //     console.log(gif1);

    //     expect(gif1).toEqual({
    //         id: expect.any(String),
    //         height: expect.any(Number),
    //         width: expect.any(Number),
    //         title: expect.any(String),
    //         url: expect.any(String),
    //     });

    // });

    test('should return a list of gifs with axios mock adapter', async () => {
        mock.onGet("/search").reply(200, giphyResponseMock);

        const gifs = await getGifsByQuery("tanjiro");

        console.log(gifs);

        expect(gifs.length).toBe(25);

        gifs.forEach(gif => {
            expect(typeof gif.id).toBe('string');
            expect(typeof gif.title).toBe('string');
            expect(typeof gif.url).toBe('string');
            expect(typeof gif.height).toBe('number');
            expect(typeof gif.width).toBe('number');
        })

    });

    test('should return an empty list when query is empty', async () => {
        mock.restore();
        // mock.onGet("/search").reply(200);

        const gifs = await getGifsByQuery("");

        console.log(gifs);

        expect(gifs.length).toBe(0);
    });

    test('should handle error when API returns error', async () => {

        const spy = vi.spyOn(console, "error").mockImplementation(() => { });
        mock.onGet("/search").reply(400, {
            data: {
                message: "Bad request"
            }
        });

        const gifs = await getGifsByQuery('nezuko');

        expect(gifs.length).toBe(0);
        expect(spy).toHaveBeenCalledTimes(1);
        expect(spy).toHaveBeenCalledWith(expect.anything());
    })
});