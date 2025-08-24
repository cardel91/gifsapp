import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { CounterApp } from "./CounterApp";


describe('CounterApp', () => {

    test('should render the component', () => {
        render(<CounterApp />)

        expect(screen.getByRole('heading', { level: 1 }).innerHTML).toContain(`counter: 10`);

        expect(screen.getByRole('button', { name: "-1" })).toBeDefined();
    });

    test('should increase the counter', () => {
        render(<CounterApp />);

        const labelH1 = screen.getByRole('heading', { level: 1 });
        const button = screen.getByRole('button', { name: "+1" });

        fireEvent.click(button);

        expect(labelH1.innerHTML).toContain("counter: 11");
    });

    test('should decrease the counter', () => {
        render(<CounterApp />);

        const labelH1 = screen.getByRole('heading', { level: 1 });
        const button = screen.getByRole('button', { name: "-1" });

        fireEvent.click(button);

        expect(labelH1.innerHTML).toContain("counter: 9");
    });
})