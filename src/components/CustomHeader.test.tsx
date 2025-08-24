import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { CustomHeader } from "./CustomHeader";

describe('CustomHeader', () => {
    const title = "titulo";
    const desc = "ola k ase";

    test('should render the title correctly', () => {
        render(<CustomHeader title={title} />)

        expect(screen.getAllByText(title)).toBeDefined();

    })

    test('should render the description when provided', () => {
        render(<CustomHeader title={title} description={desc} />);

        expect(screen.getAllByText(desc)).toBeDefined();
        expect(screen.getByRole('paragraph')).toBeDefined();
        expect(screen.getByRole('paragraph').innerHTML).toBe(desc);
    });

    test('should not render description when not provided', () => {
        const { container } = render(<CustomHeader title={title} />);
        const div = container.querySelector('.content-center');
        const p = div?.querySelector('p');

        expect(p).toBeNull();
    })
})
