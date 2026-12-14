import { render, screen } from "@testing-library/react"
import { createRef } from "react"
import { describe, expect, it } from "vitest"
import { DotsLoader } from "./dots-loader"

describe("DotsLoader", () => {
  it("renders with role status and default label", () => {
    render(<DotsLoader />)
    const status = screen.getByRole("status")
    expect(status).toHaveAttribute("aria-label", "Loading")
  })

  it("renders an sr-only label", () => {
    render(<DotsLoader />)
    expect(screen.getByText("Loading")).toHaveClass("tri-sr-only")
  })

  it("uses a custom label", () => {
    render(<DotsLoader label="Thinking" />)
    expect(screen.getByRole("status")).toHaveAttribute("aria-label", "Thinking")
    expect(screen.getByText("Thinking")).toBeInTheDocument()
  })

  it("renders three animated dots", () => {
    const { container } = render(<DotsLoader />)
    expect(container.querySelectorAll(".tri-animate-dot-bounce")).toHaveLength(3)
  })

  it("applies staggered animation delays", () => {
    const { container } = render(<DotsLoader />)
    const dots = container.querySelectorAll<HTMLElement>(".tri-animate-dot-bounce")
    expect(dots[0]!).toHaveStyle({ animationDelay: "0s" })
    expect(dots[1]!).toHaveStyle({ animationDelay: "0.15s" })
    expect(dots[2]!).toHaveStyle({ animationDelay: "0.3s" })
  })

  it("applies default size of 6px to each dot", () => {
    const { container } = render(<DotsLoader />)
    const dot = container.querySelector<HTMLElement>(".tri-animate-dot-bounce")!
    expect(dot).toHaveStyle({ width: "6px" })
    expect(dot).toHaveStyle({ height: "6px" })
  })

  it("applies a custom size", () => {
    const { container } = render(<DotsLoader size={10} />)
    const dot = container.querySelector<HTMLElement>(".tri-animate-dot-bounce")!
    expect(dot).toHaveStyle({ width: "10px" })
    expect(dot).toHaveStyle({ height: "10px" })
  })

  it.each([
    ["ink", "tri-bg-primary"],
    ["brand", "tri-bg-brand"],
    ["info", "tri-bg-info"],
    ["white", "tri-bg-white"],
  ] as const)("renders color=%s", (color, expectedClass) => {
    const { container } = render(<DotsLoader color={color} />)
    expect(container.querySelector(".tri-animate-dot-bounce")).toHaveClass(
      expectedClass
    )
  })

  it("defaults to ink color", () => {
    const { container } = render(<DotsLoader />)
    expect(container.querySelector(".tri-animate-dot-bounce")).toHaveClass(
      "tri-bg-primary"
    )
  })

  it("forwards ref to the span element", () => {
    const ref = createRef<HTMLSpanElement>()
    render(<DotsLoader ref={ref} />)
    expect(ref.current).toBeInstanceOf(HTMLSpanElement)
  })

  it("merges custom className", () => {
    render(<DotsLoader className="custom" />)
    expect(screen.getByRole("status")).toHaveClass("custom")
  })

  it("passes through arbitrary props", () => {
    render(<DotsLoader data-testid="dots" />)
    expect(screen.getByTestId("dots")).toBeInTheDocument()
  })
})
