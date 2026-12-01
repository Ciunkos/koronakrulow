import React from "react";
import { render } from "@testing-library/react";
import { expect, test } from "vitest";

import Legal from "./Legal.tsx";

test("links back to the home page so crawlers that render JS see an internal link", () => {
  const { container } = render(
    <Legal details={false} toggleDetails={() => {}} />
  );
  const homeLinks = [...container.querySelectorAll("a")].filter(
    (link) => link.getAttribute("href") === "https://koronakrulow.pl/"
  );
  expect(homeLinks).toHaveLength(1);
  expect(homeLinks[0].hasAttribute("target")).toBe(false);
});
