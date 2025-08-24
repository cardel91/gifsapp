import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { SearchBar } from "./SearchBar";

describe('SearchBar', () => {

    test('should render searchbar correctly', () => {
        const { container } = render(<SearchBar onQuerySearch={() => { }} />);

        expect(container).toMatchSnapshot();
        expect(screen.getByRole('textbox')).toBeDefined();
        expect(screen.getByRole('button')).toBeDefined();
    });

    test('should call onQuerySearch with the correct value after 700ms', async () => {

        const onQuery = vi.fn();

        render(<SearchBar onQuerySearch={onQuery} />);

        const input = screen.getByRole('textbox');
        fireEvent.change(input, { /*event.target*/ target: { value: "test" } });

        // await new Promise(res => setTimeout(res, 701));

        // espera la evaluacion de test2
        await waitFor(() => {
            expect(onQuery).toHaveBeenCalled();
            expect(onQuery).toHaveBeenCalledWith("test");
        })
        // screen.debug();

    })

    test('should call only once with the last value', async () => {
        const onQuery = vi.fn();

        render(<SearchBar onQuerySearch={onQuery} />);


        const input = screen.getByRole('textbox');
        fireEvent.change(input, { /*event.target*/ target: { value: "t" } });
        fireEvent.change(input, { /*event.target*/ target: { value: "te" } });

        // await new Promise(res => setTimeout(res, 701));

        // espera la evaluacion de test2
        await waitFor(() => {
            expect(onQuery).toHaveBeenCalledTimes(1);
            expect(onQuery).toHaveBeenCalledWith("te");
        })
    })

    test('should call onQuery when button clicked with the input value', () => {
        const onQuery = vi.fn();

        render(<SearchBar onQuerySearch={onQuery} />);

        const input = screen.getByRole('textbox');
        fireEvent.change(input, { /*event.target*/ target: { value: "t" } });

        const button = screen.getByRole('button');
        fireEvent.click(button);

        expect(onQuery).toHaveBeenCalledTimes(1);
        expect(onQuery).toHaveBeenCalledWith("t");


    })

    test('should have the correct value on input', () => {
        const value = "Buscar"
        render(<SearchBar onQuerySearch={() => { }} placeholder={value} />);
        expect(screen.getByPlaceholderText(value)).toBeDefined();
    })


})