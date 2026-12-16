import { SplitText } from "./customSplitText";
import gsap from "gsap";
import { smoother } from "../Navbar";

export function initialFX() {
  document.body.style.overflowY = "auto";
  smoother.start();
  document.getElementsByTagName("main")[0].classList.add("main-active");
  gsap.to("body", {
    backgroundColor: "#0a0e17",
    duration: 0.5,
    delay: 1,
  });

  var landingText = new SplitText(
    [".landing-info h3", ".landing-intro h2", ".landing-intro h1"],
    {
      type: "chars,lines",
      linesClass: "split-line",
    }
  );
  gsap.fromTo(
    landingText.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  let TextProps = { type: "chars,lines", linesClass: "split-h2" };

  var landingText2 = new SplitText(".landing-h2-info", TextProps);
  gsap.fromTo(
    landingText2.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  gsap.fromTo(
    ".landing-info-h2",
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      y: 0,
      delay: 0.8,
    }
  );
  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );

  var landingText3 = new SplitText(".landing-h2-info-1", TextProps);
  var landingText4 = new SplitText(".landing-h2-1", TextProps);
  var landingText5 = new SplitText(".landing-h2-2", TextProps);

  SyncLoopText(
    landingText4.chars,
    landingText2.chars,
    landingText5.chars,
    landingText3.chars
  );
}

function SyncLoopText(
  pair1Top: HTMLElement[],
  pair1Bottom: HTMLElement[],
  pair2Top: HTMLElement[],
  pair2Bottom: HTMLElement[]
) {
  gsap.set([...pair2Top, ...pair2Bottom], { opacity: 0, y: 80 });

  const tl = gsap.timeline({ repeat: -1, delay: 4.5 });

  tl.addLabel("toPair2")
    .to(
      pair1Top,
      {
        opacity: 0,
        y: -80,
        duration: 0.8,
        ease: "power3.inOut",
        stagger: { amount: 0.35 },
      },
      "toPair2"
    )
    .to(
      pair1Bottom,
      {
        opacity: 0,
        y: -80,
        duration: 0.8,
        ease: "power3.inOut",
        stagger: { amount: 0.35 },
      },
      "toPair2"
    )
    .fromTo(
      pair2Top,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.inOut",
        stagger: { amount: 0.35 },
        immediateRender: false,
      },
      "toPair2+=0.15"
    )
    .fromTo(
      pair2Bottom,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.inOut",
        stagger: { amount: 0.35 },
        immediateRender: false,
      },
      "toPair2+=0.15"
    )
    .addLabel("toPair1", "+=3.5")
    .to(
      pair2Top,
      {
        opacity: 0,
        y: -80,
        duration: 0.8,
        ease: "power3.inOut",
        stagger: { amount: 0.35 },
      },
      "toPair1"
    )
    .to(
      pair2Bottom,
      {
        opacity: 0,
        y: -80,
        duration: 0.8,
        ease: "power3.inOut",
        stagger: { amount: 0.35 },
      },
      "toPair1"
    )
    .fromTo(
      pair1Top,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.inOut",
        stagger: { amount: 0.35 },
        immediateRender: false,
      },
      "toPair1+=0.15"
    )
    .fromTo(
      pair1Bottom,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.inOut",
        stagger: { amount: 0.35 },
        immediateRender: false,
      },
      "toPair1+=0.15"
    )
    .to({}, { duration: 3.5 });
}
