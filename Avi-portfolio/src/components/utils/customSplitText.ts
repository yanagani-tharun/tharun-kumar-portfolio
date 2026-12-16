export interface SplitTextOptions {
  type?: string;
  linesClass?: string;
}

/**
 * Lightweight domain-unrestricted replacement for GSAP SplitText.
 * Splits target elements into lines, words, and/or chars while preserving
 * line breaks (<br>) and nested element tags.
 */
export class SplitText {
  chars: HTMLElement[] = [];
  words: HTMLElement[] = [];
  lines: HTMLElement[] = [];
  private originals: Array<{ el: HTMLElement; html: string }> = [];

  constructor(
    target: string | Element | Array<string | Element> | NodeListOf<Element>,
    options: SplitTextOptions = {}
  ) {
    const elements = this.resolveTargets(target);
    const types = (options.type ?? "chars,words,lines")
      .split(",")
      .map((t) => t.trim().toLowerCase());
    const wantChars = types.includes("chars");
    const wantWords = types.includes("words");
    const wantLines = types.includes("lines");
    const linesClass = options.linesClass ?? "split-line";

    elements.forEach((el) => {
      this.originals.push({ el, html: el.innerHTML });
      this.splitElement(el, { wantChars, wantWords, wantLines, linesClass });
    });
  }

  revert(): void {
    this.originals.forEach(({ el, html }) => {
      el.innerHTML = html;
    });
    this.chars = [];
    this.words = [];
    this.lines = [];
  }

  private resolveTargets(
    target: string | Element | Array<string | Element> | NodeListOf<Element>
  ): HTMLElement[] {
    if (typeof target === "string") {
      return Array.from(document.querySelectorAll<HTMLElement>(target));
    }
    if (target instanceof Element) {
      return [target as HTMLElement];
    }
    if (Array.isArray(target)) {
      const resolved: HTMLElement[] = [];
      target.forEach((item) => {
        if (typeof item === "string") {
          resolved.push(...Array.from(document.querySelectorAll<HTMLElement>(item)));
        } else if (item instanceof Element) {
          resolved.push(item as HTMLElement);
        }
      });
      return resolved;
    }
    return Array.from(target) as HTMLElement[];
  }

  private splitElement(
    root: HTMLElement,
    opts: {
      wantChars: boolean;
      wantWords: boolean;
      wantLines: boolean;
      linesClass: string;
    }
  ): void {
    const childNodes = Array.from(root.childNodes);
    root.innerHTML = "";

    const createLineWrapper = () => {
      const lineDiv = document.createElement("div");
      if (opts.linesClass) {
        lineDiv.className = opts.linesClass;
      }
      this.lines.push(lineDiv);
      root.appendChild(lineDiv);
      return lineDiv;
    };

    let currentContainer: HTMLElement = opts.wantLines ? createLineWrapper() : root;

    const appendText = (text: string, targetContainer: HTMLElement) => {
      if (!text) return;

      if (opts.wantChars) {
        // Split into words and whitespace so words wrap cleanly unless nowrap is set
        const tokens = text.split(/(\s+)/);
        tokens.forEach((token) => {
          if (!token) return;
          if (/^\s+$/.test(token)) {
            const spaceSpan = document.createElement("span");
            spaceSpan.style.display = "inline-block";
            spaceSpan.style.whiteSpace = "pre";
            spaceSpan.textContent = " ";
            targetContainer.appendChild(spaceSpan);
            return;
          }

          const wordWrap = document.createElement("span");
          wordWrap.style.display = "inline-block";
          wordWrap.style.whiteSpace = "nowrap";

          Array.from(token).forEach((ch) => {
            const charSpan = document.createElement("span");
            charSpan.style.display = "inline-block";
            charSpan.textContent = ch;
            this.chars.push(charSpan);
            wordWrap.appendChild(charSpan);
          });

          if (opts.wantWords) {
            this.words.push(wordWrap);
          }
          targetContainer.appendChild(wordWrap);
        });
      } else if (opts.wantWords) {
        const tokens = text.split(/(\s+)/);
        tokens.forEach((token) => {
          if (!token) return;
          if (/^\s+$/.test(token)) {
            targetContainer.appendChild(document.createTextNode(" "));
            return;
          }
          const wordSpan = document.createElement("span");
          wordSpan.style.display = "inline-block";
          wordSpan.textContent = token;
          this.words.push(wordSpan);
          targetContainer.appendChild(wordSpan);
        });
      } else {
        targetContainer.appendChild(document.createTextNode(text));
      }
    };

    const walk = (node: Node, targetContainer: HTMLElement) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const value = node.textContent?.replace(/\s+/g, " ") ?? "";
        appendText(value, targetContainer);
        return;
      }

      if (node.nodeType === Node.ELEMENT_NODE) {
        const elem = node as HTMLElement;
        if (elem.tagName === "BR") {
          if (opts.wantLines) {
            currentContainer = createLineWrapper();
          } else {
            targetContainer.appendChild(document.createElement("br"));
          }
          return;
        }

        const clone = elem.cloneNode(false) as HTMLElement;
        targetContainer.appendChild(clone);
        Array.from(elem.childNodes).forEach((child) => walk(child, clone));
      }
    };

    childNodes.forEach((node) => {
      if (node.nodeType === Node.ELEMENT_NODE && (node as HTMLElement).tagName === "BR") {
        if (opts.wantLines) {
          currentContainer = createLineWrapper();
        } else {
          root.appendChild(document.createElement("br"));
        }
      } else {
        walk(node, currentContainer);
      }
    });
  }
}
