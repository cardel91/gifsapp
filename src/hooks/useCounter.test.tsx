import { describe, expect, test } from "vitest";
import { useCounter } from "./useCounter";
import { act, renderHook } from "@testing-library/react";

describe('useCounter', () => {

    test('should initialize with default value of 10', () => {
        // result
        const { result } = renderHook(() => useCounter());

        expect(result.current.counter).toBe(10);
    });

    test('should initialize with value of 100', () => {
        const initialValue = 100;
        const { result } = renderHook(() => useCounter(initialValue));

        expect(result.current.counter).toBe(initialValue);
    });

    test('should increase counter when handleAdd is called', () => {
        const { result } = renderHook(() => useCounter());

        // actualiza el valor (solo se llama una accion)
        act(() => {
            result.current.handleAdd();
        });

        expect(result.current.counter).toBe(11);

    })

    test('should decrease counter when handleSub is called', () => {
        const { result } = renderHook(() => useCounter());

        // actualiza el valor (solo se llama una accion)
        act(() => {
            result.current.handleSub();
        });

        expect(result.current.counter).toBe(9);

    })

    test('should reset counter when handleReset is called', () => {
        const { result } = renderHook(() => useCounter());

        // actualiza el valor (solo se llama una accion)
        act(() => {
            result.current.handleSub();
        });

        act(() => {
            result.current.handleReset();
        });

        expect(result.current.counter).toBe(10);

    })

});
