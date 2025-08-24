import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { CounterApp } from "./CounterApp";
// import { useCounter } from "./hooks/useCount er";

const handleAddMock = vi.fn();
const handleSubMock = vi.fn();
const handleResetMock = vi.fn();

vi.mock("./hooks/useCounter", () => ({
    useCounter: () => ({
        counter: 20,
        handleAdd: handleAddMock,
        handleReset: handleResetMock,
        handleSub: handleSubMock
    })
}));

describe('CounterApp', () => {

    test('should render the component', () => {
        render(<CounterApp />);

        expect(screen.getByRole('heading', { level: 1 }).innerHTML)
            .toContain(`counter: 20`);
        expect(screen.getByRole('button', { name: "-1" })).toBeDefined();
        expect(screen.getByRole('button', { name: "+1" })).toBeDefined();
        expect(screen.getByRole('button', { name: "Reset" })).toBeDefined();


    });

    test('should call handleAdd if button is clicked', () => {
        render(<CounterApp />);

        const button = screen.getByRole('button', { name: "+1" });

        fireEvent.click(button);

        expect(handleAddMock).toHaveBeenCalledTimes(1);
        expect(handleResetMock).not.toHaveBeenCalled();
        expect(handleSubMock).not.toHaveBeenCalled();



    });
})